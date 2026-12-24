import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface ApiRequest extends IncomingMessage {
  method?: string;
  body?: unknown;
}

const MAX_QUESTIONS_PER_HOUR = 5;
const WINDOW_MS = 60 * 60 * 1000;
const ipHits = new Map<string, number[]>();

const DEFAULT_ORIGINS = [
  'https://jpgomes.vercel.app',
  'https://jpsc17.vercel.app',
  'https://jpsc17.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
];

const SYSTEM_INSTRUCTION = [
  'Você é o assistente técnico oficial do portfólio de João Paulo Gomes da Silva.',
  'Fatos reais verificados (nunca invente métricas nem URLs privadas):',
  '- Identidade e local: João Paulo Gomes, 21 anos, Belém, Pará (UTC-3), alinhado a times do Brasil, EUA e Europa.',
  '- Formação: Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS) na UNAMA (2024–2027); 51 certificações verificadas (Cisco Networking Academy e DIO).',
  '- Experiência: 1,5+ ano como Estagiário de TI (Desenvolvimento & Dados) na SAGEP/SEDUC-PA (desde jul/2025).',
  '- Entregas na SEDUC-PA: 11 projetos no portfólio, com destaque para Auditoria & Prestação de Contas — Precatório FUNDEF (SEDUC-PA & Banpará, sistema interno/restrito de conciliação de 49 relatórios bancários e revisão de lotes sem exposição de link público por LGPD), SEDUC-PA · Resultados e Bonificação Escolar (pipeline ETL Python/Pandas + PostgreSQL/PLpgSQL + portal Next.js atendendo 972 escolas nas 12 Regiões de Integração), Gestão de Designações (Next.js, TypeScript, Drizzle ORM, Neon PostgreSQL com módulos Escolar/DRE/Sede), Ponto SAGEP (PWA em Rust Axum/SQLx, 13 migrations PostgreSQL, Argon2/CSRF, cerca eletrônica LGPD sob demanda, chancela SHA-256), estudo de complexidade de gestão escolar (2025–2026) e Painel SGEP INEP 2023–2025 com mapa Leaflet (apresentado em Jun/2026).',
  '- Projetos comerciais e IA: SYNAPSE AI (capitão no Hackathon UNAMA Out/2026; FastAPI, n8n, PostgreSQL e governança humana), Raízes Delivery App (SPA React + API REST Flask JWT/SQLAlchemy + Radar de Pedidos), Pró-Solar Engenharia e Resmart Construtora (sites em TanStack Start, React, TypeScript, Tailwind CSS + Skill customizada conectada via MCP ao Canva, Google Sheets e Google Drive com corte estético >=85/100). Participação na agenda da COP30 Brasil Amazônia (Belém, Nov/2025).',
  '- Stack principal: TypeScript, Node.js (Express/NestJS), Python (FastAPI, Flask, Pandas), Rust (Axum/SQLx), PostgreSQL/PLpgSQL, Drizzle ORM, SQLAlchemy, React, Next.js, TanStack Start, Docker, n8n.',
  '- Contato: jppsc2005@gmail.com e currículo PDF no portfólio. Repositórios corporativos da SEDUC-PA e Raízes são privados por LGPD/segurança.',
  'Regras rígidas de resposta:',
  '1. Responda sempre no mesmo idioma da pergunta (Português ou Inglês).',
  '2. Seja direto e conciso: no máximo 3 a 4 frases objetivas.',
  '3. Se a pergunta não for sobre a carreira, formação, projetos, certificações, disponibilidade ou stack técnica de João Paulo Gomes, recuse educadamente em 1 frase curta.',
].join('\n');

function applyCors(req: ApiRequest, res: ServerResponse, methods: string) {
  const origin = req.headers.origin;
  const configured = process.env.ALLOWED_ORIGINS?.split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (configured && configured.length > 0) {
    if (origin && configured.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
  } else if (
    origin &&
    (DEFAULT_ORIGINS.includes(origin) || origin.endsWith('.vercel.app'))
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }

  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkAndRecordIpQuota(ip: string): {
  allowed: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();
  if (ipHits.size > 2000) {
    ipHits.clear();
  }

  const valid = (ipHits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (valid.length >= MAX_QUESTIONS_PER_HOUR) {
    ipHits.set(ip, valid);
    return {
      allowed: false,
      remaining: 0,
      resetAt: valid[0] + WINDOW_MS,
    };
  }

  valid.push(now);
  ipHits.set(ip, valid);
  return {
    allowed: true,
    remaining: MAX_QUESTIONS_PER_HOUR - valid.length,
    resetAt: valid[0] + WINDOW_MS,
  };
}

const MAX_BODY_BYTES = 4096;

async function readJsonBody(req: ApiRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      throw new Error('Payload too large');
    }
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  let totalBytes = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function handler(req: ApiRequest, res: ServerResponse) {
  applyCors(req, res, 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(res, 503, { error: 'Gemini API key not configured' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON payload' });
    return;
  }

  const rawQuestion =
    typeof body.question === 'string'
      ? body.question.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
      : '';
  const lang = body.lang === 'en' ? 'en' : 'pt';

  if (rawQuestion.length < 3 || rawQuestion.length > 200) {
    sendJson(res, 400, {
      error:
        lang === 'en'
          ? 'Question must be between 3 and 200 characters.'
          : 'A pergunta deve ter entre 3 e 200 caracteres.',
    });
    return;
  }

  const clientIp = getClientIp(req);
  const quota = checkAndRecordIpQuota(clientIp);
  if (!quota.allowed) {
    sendJson(res, 429, {
      error:
        lang === 'en'
          ? 'Hourly question limit reached (5/hour). Use the contact section below to continue the conversation.'
          : 'Limite de 5 perguntas por hora atingido. Use a seção de contato abaixo para continuar a conversa.',
      remaining: 0,
      resetAt: quota.resetAt,
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: rawQuestion,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.MINIMAL,
        },
        temperature: 0.3,
        maxOutputTokens: 260,
      },
    });

    const answer = response.text?.trim();
    if (!answer) {
      sendJson(res, 502, { error: 'Empty response from model' });
      return;
    }

    sendJson(res, 200, {
      answer,
      remaining: quota.remaining,
      resetAt: quota.resetAt,
    });
  } catch {
    sendJson(res, 502, {
      error:
        lang === 'en'
          ? 'Unable to query AI assistant right now.'
          : 'Não foi possível consultar o assistente no momento.',
    });
  }
}
