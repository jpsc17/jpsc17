import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Lock, X } from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS_EN, UI_COPY } from '../i18n/translations';
import type { Project } from '../types/project';
import { FundefMiniCover } from './covers/FundefMiniCover';
import { TechIcon } from './TechIcon';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

interface CaseStudyDetails {
  layers: string;
  problem: string;
  highlights: string[];
  delivery: string;
}

const CASE_STUDIES_PT: Record<string, CaseStudyDetails> = {
  'gestao-designacoes-seduc': {
    layers:
      'Planilhas Corporativas → Importer Python (Hash) → Neon PostgreSQL + Drizzle ORM → Next.js 16 (Escolar / DRE / Sede)',
    problem:
      'Acompanhar vínculos docentes, desvios de lotação e equipes gestoras distribuídas entre escolas, DREs e Sede da SEDUC-PA demandava cruzamento manual lento e suscetível a divergências.',
    highlights: [
      'Arquitetura modular dividida nos fluxos Escolar, DRE e Sede com autenticação NextAuth e controle granular de acesso.',
      'Importador rastreado em Python com verificação por hash para ingestão segura de lotes corporativos.',
      'Busca global rápida (Ctrl+K) e painéis analíticos com Recharts para detecção imediata de desvios de lotação.',
    ],
    delivery:
      'Painel gerencial GovTech estruturado para auditoria contínua e apoio às decisões de lotação na SAGEP/SEDUC-PA.',
  },
  'sistema-seduc': {
    layers:
      'Planilhas & PDFs (.xlsx/.pdf) → Pipeline Python (Pandas/OpenPyXL/Psycopg2) → PostgreSQL + PLpgSQL (Views Materializadas) → Portal Next.js',
    problem:
      'Consolidar resultados avaliativos, critérios estatísticos de desempate e elegibilidade à bonificação escolar para 972 escolas nas 12 Regiões de Integração do Pará exigia alta precisão e auditabilidade.',
    highlights: [
      'Pipeline ETL determinístico em Python com higienização, normalização e validação cruzada de unidades escolares.',
      'Motor de cálculo e regras de desempate executados diretamente em PostgreSQL / PLpgSQL com views materializadas.',
      'Portal analítico em Next.js App Router para consulta transparente de metas, indicadores regionais e status de premiação.',
    ],
    delivery:
      'Base auditada e publicada atendendo 972 escolas estaduais pelas 12 Regiões de Integração do Pará.',
  },
  'ponto-sagep-seduc': {
    layers:
      'PWA React/Vite → API Rust (Axum 0.8 + SQLx 0.8 + Tokio) → 13 Migrations PostgreSQL (Triggers + SHA-256)',
    problem:
      'Modernizar o registro institucional de frequência na SAGEP/SEDUC-PA garantindo precisão de relógio UTC, privacidade de localização (LGPD) e imutabilidade documental dos espelhos mensais.',
    highlights: [
      'API de alta concorrência e segurança em Rust (Axum 0.8 + SQLx 0.8) protegida com Argon2, cookies HttpOnly, CSRF e chaves de idempotência.',
      'Cerca eletrônica LGPD acionada apenas sob demanda no instante do registro, sem rastreamento contínuo em segundo plano.',
      'Geração de espelhos mensais com chancela criptográfica SHA-256 e triggers PostgreSQL garantindo trilha de auditoria imutável.',
    ],
    delivery:
      'PWA institucional concebido para operação crítica com integridade documental e conformidade com a LGPD.',
  },
  'raizes-delivery': {
    layers:
      'SPA React + TanStack Query → API REST Flask (JWT + SQLAlchemy ORM) → PostgreSQL + Radar de Pedidos em Tempo Real',
    problem:
      'Substituir anotações manuais de pedidos por aplicativo e reduzir custos com comissões de intermediários conectando vitrine digital, cozinha e controle financeiro em tempo real.',
    highlights: [
      'Front-end React/TypeScript desacoplado de uma API REST Flask autenticada via JWT (Flask-JWT-Extended + Werkzeug).',
      'Cálculo automático de taxa por região e fluxo de checkout multi-pagamento com acompanhamento em 4 etapas.',
      'Radar de Pedidos para a cozinha com alertas visuais/sonoros e painel gerencial de faturamento e ticket médio.',
    ],
    delivery:
      'Operação comercial completa unificando atendimento ao cliente, produção na cozinha e visibilidade financeira.',
  },
  'auditoria-fundef-seduc': {
    layers:
      'Relatórios Bancários Banpará (49 folhas) → Pipeline Python de Conciliação → Base Auditada (Anonimizada) → Painel Next.js + Tailwind',
    problem:
      'Conciliar dezenas de relatórios bancários de pagamento do Precatório FUNDEF entre servidores ativos e herdeiros habilitados exigia cruzamento auditável e rastreamento de pendências de revisão.',
    highlights: [
      'Motor de auditoria cruzada consolidando lotes bancários, status de efetivação e ocorrências pendentes de revisão.',
      'Painel analítico em 4 abas com resumo por grupo (Servidores vs. Herdeiros), filtros e consulta estruturada com proteção de PII.',
      'Interface demonstrativa no portfólio operando exclusivamente com dados simulados/anonimizados em conformidade com a LGPD.',
    ],
    delivery:
      'Painel interno de auditoria e prestação de contas desenvolvido para suporte à equipe da SEDUC-PA & Banpará.',
  },
};

const CASE_STUDIES_EN: Record<string, CaseStudyDetails> = {
  'gestao-designacoes-seduc': {
    layers:
      'Corporate Spreadsheets → Hashed Python Importer → Neon PostgreSQL + Drizzle ORM → Next.js 16 (School / DRE / HQ)',
    problem:
      'Tracking faculty placements, staffing deviations, and school leadership across local schools, regional offices (DRE), and HQ at SEDUC-PA previously relied on slow manual cross-checks.',
    highlights: [
      'Multi-scope architecture split across School, DRE, and HQ portals backed by NextAuth and strict role boundaries.',
      'Hashed Python ingestion pipeline ensuring traceable, idempotent spreadsheet imports into Neon PostgreSQL.',
      'Global Ctrl+K command lookup and Recharts analytics for immediate staffing discrepancy detection.',
    ],
    delivery:
      'GovTech management suite engineered for continuous auditing and placement oversight at SAGEP/SEDUC-PA.',
  },
  'sistema-seduc': {
    layers:
      'Raw Files (.xlsx/.pdf) → Python ETL (Pandas/OpenPyXL/Psycopg2) → PostgreSQL + PLpgSQL Materialized Views → Next.js Portal',
    problem:
      'Auditing school assessment outcomes, statistical tie-breaking rules, and bonus eligibility for 972 state schools across 12 Integration Regions demanded reproducible accuracy.',
    highlights: [
      'Deterministic Python ETL sanitizing raw spreadsheets and validating institutional school IDs.',
      'Scoring and statistical tie-breaking rules computed inside PostgreSQL / PLpgSQL materialized views.',
      'Next.js App Router portal providing regional visibility into school targets, rankings, and awards.',
    ],
    delivery:
      'Audited state-wide bonus calculation pipeline and portal spanning 972 schools in Pará.',
  },
  'ponto-sagep-seduc': {
    layers:
      'React/Vite PWA → Rust API (Axum 0.8 + SQLx 0.8 + Tokio) → 13 PostgreSQL Migrations (Triggers + SHA-256)',
    problem:
      'Modernizing employee time-tracking at SAGEP/SEDUC-PA with server-trusted UTC timestamps, strict LGPD location privacy, and tamper-evident monthly attendance sheets.',
    highlights: [
      'Memory-safe Rust API (Axum + SQLx) fortified with Argon2 password hashing, HttpOnly cookies, CSRF protection, and idempotency keys.',
      'On-demand LGPD geofencing checked strictly at clock-in time with zero background tracking.',
      'SHA-256 cryptographic document seals backed by immutable PostgreSQL audit triggers.',
    ],
    delivery:
      'Enterprise PWA built for high integrity, operational auditability, and strict LGPD compliance.',
  },
  'raizes-delivery': {
    layers:
      'React + TanStack Query SPA → Flask REST API (JWT + SQLAlchemy ORM) → PostgreSQL + Live Kitchen Radar',
    problem:
      'Replacing manual chat orders and high marketplace commissions with an owned full-stack ordering, kitchen dispatch, and revenue tracking platform.',
    highlights: [
      'Decoupled React/TypeScript storefront connected to a JWT-secured Flask REST API and SQLAlchemy ORM.',
      'Automatic neighborhood delivery fee calculation and 4-stage live order status progression.',
      'Live Kitchen Order Radar with visual/audio cues plus revenue and average-ticket analytics.',
    ],
    delivery:
      'Full commercial platform unifying customer checkout, kitchen workflow, and financial oversight.',
  },
  'auditoria-fundef-seduc': {
    layers:
      'Banpará Banking Reports (49 sheets) → Python Reconciliation Pipeline → Audited Store (Anonymized) → Next.js + Tailwind Dashboard',
    problem:
      'Reconciling dozens of banking payment reports for the FUNDEF Court Order across active staff and legal heirs required auditable cross-checking and exception tracking.',
    highlights: [
      'Cross-audit reconciliation engine consolidating banking batches, settlement status, and records flagged for review.',
      '4-tab analytical dashboard comparing Direct Staff vs. Legal Heirs with structured PII-protected lookup.',
      'Portfolio showcase runs strictly with simulated/anonymized data in compliance with LGPD.',
    ],
    delivery:
      'Internal audit and accountability dashboard engineered for SEDUC-PA & Banpará oversight.',
  },
};

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects.caseStudy;
  const enProject = project && lang === 'en' ? PROJECTS_EN[project.id] : undefined;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const details = project
    ? lang === 'en'
      ? CASE_STUDIES_EN[project.id]
      : CASE_STUDIES_PT[project.id]
    : undefined;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {project.id.includes('seduc') && (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white p-0.5">
                      <img
                        src={seducLogo}
                        alt="SEDUC-PA"
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
                    {copy.eyebrow}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]"
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {enProject?.tagline ?? project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.closeAria}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-container)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {project.id === 'auditoria-fundef-seduc' && (
                <div className="flex flex-col gap-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)]">
                    <FundefMiniCover variant="modal" />
                  </div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                    <Lock className="h-3 w-3 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Demonstrative interface with simulated/anonymized data in compliance with LGPD.'
                        : 'Interface demonstrativa com dados simulados/anonimizados em conformidade com a LGPD.'}
                    </span>
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                  {copy.problemTitle}
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                  {details?.problem ?? enProject?.description ?? project.description}
                </p>
              </div>

              {details && (
                <>
                  <div>
                    <h4 className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                      {copy.architectureTitle}
                    </h4>
                    <div className="mt-2 flex items-start gap-2.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] p-3.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
                      <Layers
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{details.layers}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                      {copy.highlightsTitle}
                    </h4>
                    <ul className="mt-2 space-y-2 border-l-2 border-l-[var(--accent-primary)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {details.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <div>
                <h4 className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                  {copy.stackTitle}
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-2.5 py-1 font-mono text-xs text-[var(--ink-primary)]"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {details && (
                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)] uppercase">
                    {copy.deliveryTitle}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {details.delivery}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.privacyNote}</span>
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-[2px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {copy.closeButton}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
