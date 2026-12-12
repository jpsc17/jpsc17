import type { Language } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import githubStats from '../data/githubStats.json';
import { EDUCATION, PROFILE } from '../data/profile';
import projectsData from '../data/projects.json';

export type AssistantPresetId = 'seduc' | 'stacks' | 'dados';

export interface AskResult {
  answer: string;
  source: 'api' | 'local';
}

const ASK_API_URL =
  (import.meta.env.VITE_ASK_API_URL as string | undefined)?.trim() || '/api/ask';

function buildLocalAnswer(query: string, lang: Language, presetId?: AssistantPresetId): string {
  const q = query.toLowerCase();
  const commits = githubStats.summary.totalCommits;
  const repos = githubStats.summary.totalRepos;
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

  if (/\b(contato|contact|vaga|dispon|hire|curriculo|currículo|resume|pdf|email|belém|belem|utc|hora)\b/.test(q)) {
    return isEn
      ? `I'm based in ${PROFILE.location} (UTC-3), aligned with teams across Brazil, the US, and Europe, and open to Back-End, Full-Stack, and Data Engineering opportunities. You can reach me directly at ${PROFILE.email}, via LinkedIn, or download my 1-page ATS resume right from the Hero or Contact section.`
      : `Moro em ${PROFILE.location} (UTC-3), com rotina alinhada a times do Brasil, EUA e Europa, e estou aberto a oportunidades em Back-End, Full-Stack e Engenharia de Dados. Você pode falar comigo direto por ${PROFILE.email}, LinkedIn ou pelo formulário abaixo, além de baixar meu currículo em PDF no Hero ou Contato.`;
  }

  return isEn
    ? `I'm ${PROFILE.name}, Systems Analysis student at UNAMA (${EDUCATION.period}) and IT Intern at SEDUC-PA since Jul 2025. Highlights: ETL & portal covering 972 schools, Staff Assignment Management, ${projectsCount} portfolio systems, ${commits}+ GitHub commits, and ${certsCount} certifications. Ask specifically about SEDUC-PA, my stacks, Data/ETL/AI, UNAMA/certifications, or availability.`
    : `Sou ${PROFILE.name}, estudante de ADS na UNAMA (${EDUCATION.period}) e estagiário de TI na SAGEP/SEDUC-PA desde jul/2025. Meus destaques incluem pipelines e portal para 972 escolas, Gestão de Designações, ${projectsCount} projetos no portfólio, ${commits}+ commits no GitHub e ${certsCount} certificações. Pergunte sobre SEDUC-PA, stacks em produção, Dados/IA, certificações ou disponibilidade.`;
}

export async function askCareerAssistant(
  question: string,
  lang: Language,
  presetId?: AssistantPresetId,
): Promise<AskResult> {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) {
    return { answer: buildLocalAnswer('', lang, presetId), source: 'local' };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3500);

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
        contextVersion: 'v2-editorial',
      }),
      signal: controller.signal,
    });

    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = (await response.json()) as { answer?: unknown };
        if (typeof data.answer === 'string' && data.answer.trim().length > 0) {
          return { answer: data.answer.trim(), source: 'api' };
        }
      }
    }
  } catch {
    // Endpoint /api/ask ainda não configurado ou offline: utiliza resposta contextual local com dados reais.
  } finally {
    window.clearTimeout(timeout);
  }

  return {
    answer: buildLocalAnswer(cleanQuestion, lang, presetId),
    source: 'local',
  };
}
