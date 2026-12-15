import type { Language } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import githubStats from '../data/githubStats.json';
import { EDUCATION, PROFILE } from '../data/profile';
import projectsData from '../data/projects.json';

export type AssistantPresetId = 'seduc' | 'stacks' | 'dados';

export type AskSource = 'preset' | 'api' | 'local-fallback' | 'rate-limit' | 'validation';

export interface AskResult {
  answer: string;
  source: AskSource;
  remaining: number;
  rateLimited?: boolean;
}

export interface LivePortfolioMetrics {
  totalCommits?: number;
  totalRepos?: number;
}

export const AI_MAX_QUESTION_LENGTH = 200;
export const AI_MIN_QUESTION_LENGTH = 3;
export const AI_MAX_PER_HOUR = 5;

const STORAGE_KEY = 'jp-ai-rate-v2';
const WINDOW_MS = 60 * 60 * 1000;

const ASK_API_URL =
  (import.meta.env.VITE_ASK_API_URL as string | undefined)?.trim() || '/api/ask';

interface StoredQuota {
  timestamps: number[];
  serverRemaining?: number;
  serverResetAt?: number;
}

function readStoredQuota(): StoredQuota {
  if (typeof window === 'undefined') {
    return { timestamps: [] };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { timestamps: [] };
    const parsed = JSON.parse(raw) as Partial<StoredQuota>;
    const now = Date.now();
    const timestamps = Array.isArray(parsed.timestamps)
      ? parsed.timestamps.filter((ts): ts is number => typeof ts === 'number' && now - ts < WINDOW_MS)
      : [];

    const validServerReset =
      typeof parsed.serverResetAt === 'number' && parsed.serverResetAt > now
        ? parsed.serverResetAt
        : undefined;

    return {
      timestamps,
      serverRemaining:
        validServerReset && typeof parsed.serverRemaining === 'number'
          ? Math.max(0, Math.min(AI_MAX_PER_HOUR, parsed.serverRemaining))
          : undefined,
      serverResetAt: validServerReset,
    };
  } catch {
    return { timestamps: [] };
  }
}

function writeStoredQuota(quota: StoredQuota) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quota));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function getAiRemainingQuota(): number {
  const quota = readStoredQuota();
  const localRemaining = Math.max(0, AI_MAX_PER_HOUR - quota.timestamps.length);
  if (typeof quota.serverRemaining === 'number') {
    return Math.min(localRemaining, quota.serverRemaining);
  }
  return localRemaining;
}

function recordLocalCustomUsage(serverRemaining?: number, serverResetAt?: number): number {
  const now = Date.now();
  const current = readStoredQuota();
  const timestamps = [...current.timestamps, now].slice(-AI_MAX_PER_HOUR);
  const next: StoredQuota = {
    timestamps,
    serverRemaining:
      typeof serverRemaining === 'number'
        ? Math.max(0, Math.min(AI_MAX_PER_HOUR, serverRemaining))
        : undefined,
    serverResetAt:
      typeof serverResetAt === 'number' && serverResetAt > now
        ? serverResetAt
        : now + WINDOW_MS,
  };
  writeStoredQuota(next);
  return getAiRemainingQuota();
}

function lockServerQuota(resetAt?: number): number {
  const now = Date.now();
  const current = readStoredQuota();
  writeStoredQuota({
    timestamps: current.timestamps,
    serverRemaining: 0,
    serverResetAt: typeof resetAt === 'number' && resetAt > now ? resetAt : now + WINDOW_MS,
  });
  return 0;
}

function buildLocalAnswer(
  query: string,
  lang: Language,
  presetId?: AssistantPresetId,
  liveMetrics?: LivePortfolioMetrics,
): string {
  const q = query.toLowerCase();
  const commits = liveMetrics?.totalCommits ?? githubStats.summary.totalCommits;
  const repos = liveMetrics?.totalRepos ?? githubStats.summary.totalRepos;
  const certsCount = certificadosData.length;
  const projectsCount = projectsData.length;

  const isEn = lang === 'en';

  if (
    presetId === 'seduc' ||
    /\b(seduc|sagep|bonifica|designa|ponto|fundef|complexidade|972|govtech)\b/.test(q)
  ) {
    return isEn
      ? `At SAGEP/SEDUC-PA (since Jul 2025), I built SEDUC-PA · School Results & Bonus (Python/Pandas/PostgreSQL ETL + Next.js portal covering 972 schools across all 12 Integration Regions of Pará) and Staff Assignment Management (Next.js, TypeScript, Drizzle ORM on Neon PostgreSQL), contributed to the Ponto SAGEP Rust/Axum attendance PWA, and worked on the 2025–2026 school management complexity study and FUNDEF court-settlement data audit.`
      : `Na SAGEP/SEDUC-PA (desde jul/2025), desenvolvi o SEDUC-PA · Resultados e Bonificação Escolar (pipeline ETL em Python/Pandas + PostgreSQL/PLpgSQL e portal Next.js para 972 escolas nas 12 Regiões de Integração do Pará) e o sistema Gestão de Designações (Next.js, TypeScript, Drizzle ORM e Neon PostgreSQL), atuei no Ponto SAGEP em Rust/Axum e conduzi análises técnicas como o estudo de complexidade escolar (2025–2026) e a auditoria do Precatório do FUNDEF.`;
  }

  if (
    presetId === 'stacks' ||
    /\b(stack|tech|tecnologia|linguage|node|python|rust|react|next|typescript|postgres|drizzle|fastapi|flask|tanstack)\b/.test(
      q,
    )
  ) {
    return isEn
      ? `In production I focus on Back-End and Full-Stack TypeScript/Python/SQL: Node.js (Express/NestJS), Python (FastAPI, Flask, Pandas), Rust (Axum + SQLx), PostgreSQL/PLpgSQL, Drizzle ORM, SQLAlchemy, React 19, Next.js, TanStack Start, Tailwind CSS, and Docker — backed by ${commits}+ commits across ${repos} repositories and ${projectsCount} showcased systems.`
      : `Em produção atuo principalmente com Back-End e Full-Stack em TypeScript, Python e SQL: Node.js (Express/NestJS), Python (FastAPI, Flask, Pandas), Rust (Axum + SQLx), PostgreSQL/PLpgSQL, Drizzle ORM, SQLAlchemy, React 19, Next.js, TanStack Start, Tailwind CSS e Docker — comprovados em ${commits}+ commits, ${repos} repositórios e ${projectsCount} sistemas publicados na vitrine.`;
  }

  if (
    presetId === 'dados' ||
    /\b(dados|data|etl|ia|ai|mcp|synapse|n8n|prosolar|pro-solar|resmart|hackathon|canva|sheets)\b/.test(
      q,
    )
  ) {
    return isEn
      ? `My Data & AI workflow combines deterministic pipelines and MCP orchestration: at SEDUC-PA I built Python/Pandas + PLpgSQL ETL flows; as Hackathon UNAMA 2026 team captain I shipped SYNAPSE AI (FastAPI, n8n, PostgreSQL with human-in-the-loop approval); and for Pró-Solar Engenharia & Resmart Construtora I structured a custom Brand & Content Skill integrating Canva, Google Sheets, and Google Drive via MCP with a 13-point checklist and >=85/100 visual gate.`
      : `Minha frente de Dados, ETL e IA combina pipelines determinísticos e orquestração MCP: na SEDUC-PA estruturei rotinas ETL em Python/Pandas + PLpgSQL; como capitão no Hackathon UNAMA 2026 entreguei o SYNAPSE AI (FastAPI, n8n e PostgreSQL com aprovação humana obrigatória); e na Pró-Solar & Resmart criei uma Skill customizada conectada via MCP ao Canva, Google Sheets e Drive com validação visual em duas camadas (corte >= 85/100).`;
  }

  if (/\b(cert|cisco|dio|unama|forma|educa|faculdade|degree|redes|network)\b/.test(q)) {
    return isEn
      ? `I am pursuing a Technologist degree in Systems Analysis & Development at ${EDUCATION.institution} (${EDUCATION.period}) and hold ${certsCount} verified technical certifications across Cisco Networking Academy (Network Support & Security, Network Addressing) and DIO (Data, AI, Node.js, Python, and Java).`
      : `Curso Tecnólogo em Análise e Desenvolvimento de Sistemas na UNAMA (${EDUCATION.period}) e mantenho ${certsCount} certificações verificadas entre a Cisco Networking Academy (Redes e Segurança) e a DIO (Dados, IA, Node.js, Python e Java).`;
  }

  if (/\b(raizes|raízes|delivery|comercial|freelance|freelancer)\b/.test(q)) {
    return isEn
      ? `Outside the public sector, I built commercial products including Raízes Delivery App (React + Flask REST API with JWT, region-based shipping, and live kitchen radar), Pró-Solar Engenharia (TanStack Start + real-time solar PV sizing simulator), and the Resmart Construtora institutional portal.`
      : `No setor privado, desenvolvi produtos comerciais completos como o Raízes Delivery App (SPA React + API Flask com JWT e Radar de Pedidos na cozinha), o portal da Pró-Solar Engenharia (TanStack Start com simulador fotovoltaico em tempo real) e o site institucional da Resmart Construtora.`;
  }

  if (
    /\b(contato|contact|vaga|dispon|hire|curriculo|currículo|resume|pdf|email|belém|belem|utc|hora)\b/.test(
      q,
    )
  ) {
    return isEn
      ? `I'm based in ${PROFILE.location} (UTC-3), aligned with teams across Brazil, the US, and Europe, and open to Back-End, Full-Stack, and Data Engineering opportunities. You can reach me directly at ${PROFILE.email}, via LinkedIn, or download my 1-page ATS resume right from the Hero or Contact section.`
      : `Moro em ${PROFILE.location} (UTC-3), com rotina alinhada a times do Brasil, EUA e Europa, e estou aberto a oportunidades em Back-End, Full-Stack e Engenharia de Dados. Você pode falar comigo direto por ${PROFILE.email}, LinkedIn ou pelo formulário abaixo, além de baixar meu currículo em PDF no Hero ou Contato.`;
  }

  return isEn
    ? `I'm ${PROFILE.name}, Systems Analysis student at UNAMA (${EDUCATION.period}) and IT Intern at SEDUC-PA since Jul 2025. Highlights: ETL & portal covering 972 schools, Staff Assignment Management, ${projectsCount} portfolio systems, ${commits}+ GitHub commits, and ${certsCount} certifications. Ask specifically about SEDUC-PA, my stacks, Data/ETL/AI, UNAMA/certifications, or availability.`
    : `Sou ${PROFILE.name}, estudante de ADS na UNAMA (${EDUCATION.period}) e estagiário de TI na SAGEP/SEDUC-PA desde jul/2025. Meus destaques incluem pipelines e portal para 972 escolas, Gestão de Designações, ${projectsCount} projetos no portfólio, ${commits}+ commits no GitHub e ${certsCount} certificações. Pergunte sobre SEDUC-PA, stacks em produção, Dados/IA, certificações ou disponibilidade.`;
}

/**
 * Resposta instantânea local (0 tokens de API e sem descontar da cota horária).
 */
export function getPresetAnswer(
  presetId: AssistantPresetId,
  lang: Language,
  liveMetrics?: LivePortfolioMetrics,
): AskResult {
  return {
    answer: buildLocalAnswer('', lang, presetId, liveMetrics),
    source: 'preset',
    remaining: getAiRemainingQuota(),
  };
}

/**
 * Pergunta personalizada enviada ao endpoint /api/ask com proteção de cota (5/hora)
 * e fallback elegante para base local quando offline ou sem serverless configurado.
 */
export async function askCustomQuestion(
  question: string,
  lang: Language,
  liveMetrics?: LivePortfolioMetrics,
): Promise<AskResult> {
  const cleanQuestion = question.trim().slice(0, AI_MAX_QUESTION_LENGTH);
  const currentRemaining = getAiRemainingQuota();

  if (cleanQuestion.length < AI_MIN_QUESTION_LENGTH) {
    return {
      answer:
        lang === 'en'
          ? `Please type at least ${AI_MIN_QUESTION_LENGTH} characters.`
          : `Digite pelo menos ${AI_MIN_QUESTION_LENGTH} caracteres.`,
      source: 'validation',
      remaining: currentRemaining,
    };
  }

  if (currentRemaining <= 0) {
    return {
      answer:
        lang === 'en'
          ? 'Hourly question limit reached (5/hour). Use the contact section below to continue the conversation.'
          : 'Limite de 5 perguntas por hora atingido. Use a seção de contato abaixo para continuar a conversa.',
      source: 'rate-limit',
      remaining: 0,
      rateLimited: true,
    };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(ASK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        question: cleanQuestion,
        lang,
      }),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (response.status === 429 && isJson) {
      const payload = (await response.json()) as { error?: string; resetAt?: number };
      const lockedRemaining = lockServerQuota(payload.resetAt);
      return {
        answer:
          payload.error?.trim() ||
          (lang === 'en'
            ? 'Hourly question limit reached (5/hour).'
            : 'Limite de 5 perguntas por hora atingido.'),
        source: 'rate-limit',
        remaining: lockedRemaining,
        rateLimited: true,
      };
    }

    if (response.status === 400 && isJson) {
      const payload = (await response.json()) as { error?: string };
      return {
        answer:
          payload.error?.trim() ||
          (lang === 'en'
            ? 'Question must be between 3 and 200 characters.'
            : 'A pergunta deve ter entre 3 e 200 caracteres.'),
        source: 'validation',
        remaining: currentRemaining,
      };
    }

    if (response.ok && isJson) {
      const data = (await response.json()) as {
        answer?: unknown;
        remaining?: unknown;
        resetAt?: unknown;
      };
      if (typeof data.answer === 'string' && data.answer.trim().length > 0) {
        const nextRemaining = recordLocalCustomUsage(
          typeof data.remaining === 'number' ? data.remaining : undefined,
          typeof data.resetAt === 'number' ? data.resetAt : undefined,
        );
        return {
          answer: data.answer.trim(),
          source: 'api',
          remaining: nextRemaining,
        };
      }
    }
  } catch {
    // Endpoint /api/ask indisponível neste host (ex.: dev local sem serverless ou GitHub Pages sem VITE_ASK_API_URL)
  } finally {
    window.clearTimeout(timeout);
  }

  const nextRemaining = recordLocalCustomUsage();
  return {
    answer: buildLocalAnswer(cleanQuestion, lang, undefined, liveMetrics),
    source: 'local-fallback',
    remaining: nextRemaining,
  };
}
