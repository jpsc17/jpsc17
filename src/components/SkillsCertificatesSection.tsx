import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import ciscoLogo from '../assets/institutions/cisco.png';
import dioLogo from '../assets/institutions/dio.png';
import { useLanguage } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcon';

interface RawCertificate {
  titulo: string;
  data: string;
  imagem: string | null;
  link: string | null;
}

type CertificateCategory =
  | 'Redes e Segurança'
  | 'Dados, IA e Excel'
  | 'Node.js e Mobile'
  | 'Python, Java e Fundamentos';

type CategoryFilter = 'Todos' | CertificateCategory;
type IssuerFilter = 'Todos' | 'Cisco' | 'DIO';
type CertificateIssuer = 'Cisco' | 'DIO';

interface CategorizedCertificate extends RawCertificate {
  id: string;
  originalIndex: number;
  category: CertificateCategory;
  issuer: CertificateIssuer;
  issuerLogo: string;
}

const SKILL_AREAS = [
  {
    items: [
      'Node.js',
      'Express.js',
      'SQLite',
      'Python',
      'FastAPI',
      'Flask',
      'Rust (Axum)',
      'NestJS',
      'JWT & NextAuth',
    ],
  },
  {
    items: [
      'SQL',
      'PostgreSQL',
      'PLpgSQL',
      'Pandas',
      'Drizzle ORM',
      'SQLAlchemy',
      'Chart.js',
      'Power BI',
      'n8n',
      'Automação ETL',
    ],
  },
  {
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'TanStack Start',
      'Tailwind CSS',
      'Vite',
      'Radix UI',
      'HTML5 & CSS3',
    ],
  },
  {
    items: [
      'Redes de Computadores',
      'Endereçamento IP',
      'Segurança de Redes',
      'Docker',
      'Git & GitHub',
      'Vercel',
      'GitHub Pages',
    ],
  },
];

const SKILL_LABEL_EN: Record<string, string> = {
  'Automação ETL': 'ETL Automation',
  'Redes de Computadores': 'Computer Networks',
  'Endereçamento IP': 'IP Addressing',
  'Segurança de Redes': 'Network Security',
};

const CATEGORIES: CategoryFilter[] = [
  'Todos',
  'Redes e Segurança',
  'Dados, IA e Excel',
  'Node.js e Mobile',
  'Python, Java e Fundamentos',
];

const ISSUERS: IssuerFilter[] = ['Todos', 'Cisco', 'DIO'];
const INITIAL_VISIBLE_CERTS = 6;
const FEATURED_CERT_INDICES = [0, 1, 2, 3, 31, 38];

const NETWORK_SECURITY_PATTERN = /\b(cisco|network|security|redes|segurança)\b/i;
const NODE_MOBILE_PATTERN =
  /\b(node(\.js)?|npm|mobile|meutudo|commonjs|ecmascript|mario kart|shopee)\b/i;
const DATA_AI_EXCEL_PATTERN =
  /\b(excel|ia|ai|inteligência artificial|dados|dashboards?|copilot|sql|power query|etl|reclame aqui|imposto de renda|investimentos|prompts?)\b/i;

function categorizeCertificate(titulo: string): CertificateCategory {
  if (NETWORK_SECURITY_PATTERN.test(titulo)) return 'Redes e Segurança';
  if (NODE_MOBILE_PATTERN.test(titulo)) return 'Node.js e Mobile';
  if (DATA_AI_EXCEL_PATTERN.test(titulo)) return 'Dados, IA e Excel';
  return 'Python, Java e Fundamentos';
}

function detectIssuer(cert: RawCertificate): {
  issuer: CertificateIssuer;
  issuerLogo: string;
} {
  const isCisco =
    NETWORK_SECURITY_PATTERN.test(cert.titulo) ||
    Boolean(cert.link && cert.link.includes('credly.com'));
  return isCisco
    ? { issuer: 'Cisco', issuerLogo: ciscoLogo }
    : { issuer: 'DIO', issuerLogo: dioLogo };
}

const RAW_CERTIFICATES: CategorizedCertificate[] = (certificadosData as RawCertificate[]).map(
  (cert, index) => {
    const { issuer, issuerLogo } = detectIssuer(cert);
    return {
      ...cert,
      id: `cert-${index}`,
      originalIndex: index,
      category: categorizeCertificate(cert.titulo),
      issuer,
      issuerLogo,
    };
  },
);

// Garante os 6 destaques estratégicos (2 Cisco + Dados/IA + Python + Node.js) na abertura inicial
const CERTIFICATES: CategorizedCertificate[] = (() => {
  const featuredSet = new Set(FEATURED_CERT_INDICES);
  const featured = FEATURED_CERT_INDICES.map((idx) => RAW_CERTIFICATES[idx]).filter(
    (item): item is CategorizedCertificate => Boolean(item),
  );
  const rest = RAW_CERTIFICATES.filter((item) => !featuredSet.has(item.originalIndex));
  return [...featured, ...rest];
})();

function CertificateFallbackCover({
  cert,
  compact = false,
}: {
  cert: CategorizedCertificate;
  compact?: boolean;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].certificates;

  return (
    <div
      className={`flex aspect-[16/10] w-full flex-col items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)] text-center ${
        compact ? 'px-4' : 'px-6'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white/90 dark:bg-[#E6F0EC]/90 ${
          compact ? 'h-10 w-10 p-1.5' : 'h-16 w-16 p-2'
        }`}
      >
        <img
          src={cert.issuerLogo}
          alt={cert.issuer}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
      <div
        className={`inline-flex items-center gap-1.5 font-mono font-medium text-[var(--accent-primary)] ${
          compact ? 'mt-2 text-[11px]' : 'mt-3 text-xs'
        }`}
      >
        <ShieldCheck className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
        <span>{`${cert.issuer} · ${copy.verifiedCredential}`}</span>
      </div>
      <p
        className={`font-display font-bold text-[var(--ink-primary)] ${
          compact ? 'mt-1 line-clamp-2 max-w-[260px] text-xs' : 'mt-1.5 max-w-md text-base'
        }`}
      >
        {cert.titulo}
      </p>
    </div>
  );
}

export function SkillsCertificatesSection() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const scCopy = UI_COPY[lang].skillsCerts;
  const metricsCopy = UI_COPY[lang].metrics;
  const certCopy = UI_COPY[lang].certificates;

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todos');
  const [selectedIssuer, setSelectedIssuer] = useState<IssuerFilter>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CategorizedCertificate | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      Todos: CERTIFICATES.length,
      'Redes e Segurança': 0,
      'Dados, IA e Excel': 0,
      'Node.js e Mobile': 0,
      'Python, Java e Fundamentos': 0,
    };
    for (const cert of CERTIFICATES) {
      counts[cert.category] += 1;
    }
    return counts;
  }, []);

  const issuerCounts = useMemo(() => {
    const counts: Record<IssuerFilter, number> = {
      Todos: CERTIFICATES.length,
      Cisco: 0,
      DIO: 0,
    };
    for (const cert of CERTIFICATES) {
      counts[cert.issuer] += 1;
    }
    return counts;
  }, []);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATES.filter((cert) => {
      if (selectedCategory !== 'Todos' && cert.category !== selectedCategory) return false;
      if (selectedIssuer !== 'Todos' && cert.issuer !== selectedIssuer) return false;
      if (!q) return true;
      return `${cert.titulo} ${cert.issuer} ${cert.category} ${cert.data}`.toLowerCase().includes(q);
    });
  }, [selectedCategory, selectedIssuer, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;
  const visibleCertificates =
    isSearching || isExpanded
      ? filteredCertificates
      : filteredCertificates.slice(0, INITIAL_VISIBLE_CERTS);
  const canExpand = !isSearching && filteredCertificates.length > INITIAL_VISIBLE_CERTS;

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSelectedIssuer('Todos');
    setSearchQuery('');
    setIsExpanded(false);
  };

  return (
    <section
      id="habilidades"
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
            {scCopy.eyebrow}
          </span>
          <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
            {scCopy.heading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
            {scCopy.subtitle}
          </p>
        </div>

        {/* 1. Habilidades em 4 colunas editoriais abertas */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {SKILL_AREAS.map((area, idx) => {
            const areaCopy = metricsCopy.skillAreas[idx];
            return (
              <ScrollReveal
                key={areaCopy.title}
                delay={idx * 0.065}
                y={24}
                className="flex flex-col gap-3 py-6 sm:px-5 first:sm:pl-0 last:lg:pr-0"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {areaCopy.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {areaCopy.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)]"
                    >
                      <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                      <span>{lang === 'en' ? (SKILL_LABEL_EN[item] ?? item) : item}</span>
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 2. Certificações (51 reais) em Grade Visual Editorial (resgate v1 + estética v2) */}
        <div id="certificados" className="scroll-mt-24 flex flex-col gap-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                {`${scCopy.certsTitle} (${CERTIFICATES.length})`}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{certCopy.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <p className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                {`${certCopy.showingPrefix} ${visibleCertificates.length} ${certCopy.showingMiddle} ${filteredCertificates.length}`}
              </p>
              <a
                href={`${PROFILE.linkedinUrl}details/certifications/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                <span>{certCopy.viewLinkedin}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Filtros: Linha 1 Categoria (drag horizontal no mobile + layoutId) + Emissor; Linha 2 Busca Ampla */}
          <div className="flex flex-col gap-3.5 border-t border-[var(--border-hairline)] pt-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
                role="tablist"
                aria-label={scCopy.categoryFilterAria}
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedCategory(category);
                        setIsExpanded(false);
                      }}
                      className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 font-mono text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'text-[var(--bg-surface)]'
                          : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'certs-category-pill'}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 z-0 rounded-[2px] bg-[var(--ink-primary)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{certCopy.categories[category]}</span>
                      <span className="relative z-10 opacity-75 tabular-nums">
                        {categoryCounts[category]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="inline-flex w-fit shrink-0 items-center rounded-[2px] border border-[var(--border-hairline)]"
                role="group"
                aria-label={scCopy.issuerFilterAria}
              >
                {ISSUERS.map((issuer, idx) => {
                  const isActive = selectedIssuer === issuer;
                  return (
                    <button
                      key={issuer}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedIssuer(issuer);
                        setIsExpanded(false);
                      }}
                      className={`px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                        idx > 0 ? 'border-l border-[var(--border-hairline)]' : ''
                      } ${
                        isActive
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {issuer === 'Todos'
                        ? lang === 'en'
                          ? 'All'
                          : 'Todos'
                        : `${issuer} (${issuerCounts[issuer]})`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full md:max-w-lg">
              <Search
                className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={scCopy.searchPlaceholder}
                aria-label={scCopy.searchAria}
                className="w-full rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent py-1.5 pl-5 pr-6 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={UI_COPY[lang].projects.clearSearchAria}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Grade Visual de Certificados (6 iniciais -> Ver todos 51) */}
          {visibleCertificates.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCertificates.map((cert, idx) => {
                  const showRealImage = Boolean(cert.imagem) && !brokenImages[cert.id];
                  return (
                    <ScrollReveal
                      key={cert.id}
                      delay={(idx % 6) * 0.065}
                      y={28}
                      className="h-full"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`${cert.titulo} — ${cert.issuer} (${cert.data})`}
                        className="group flex h-full w-full flex-col overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left transition-colors duration-150 hover:border-[var(--accent-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface-low)]">
                          {showRealImage && cert.imagem ? (
                            <img
                              src={cert.imagem}
                              alt={cert.titulo}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [cert.id]: true }))
                              }
                              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                              <CertificateFallbackCover cert={cert} compact />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)]">
                              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white/90 p-0.5 dark:bg-[#E6F0EC]/90">
                                <img
                                  src={cert.issuerLogo}
                                  alt={cert.issuer}
                                  loading="lazy"
                                  className="h-full w-full object-contain"
                                />
                              </span>
                              <span>{cert.issuer}</span>
                            </span>
                            <span className="text-[var(--ink-muted)] tabular-nums">{cert.data}</span>
                          </div>

                          <span className="line-clamp-2 font-display text-sm font-bold leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                            {cert.titulo}
                          </span>

                          <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                            <span className="truncate">{certCopy.categories[cert.category]}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </button>
                    </ScrollReveal>
                  );
                })}
              </div>

              {canExpand && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        <span>{certCopy.showLess}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        <span>{`${certCopy.showAllPrefix} (${filteredCertificates.length})`}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-start gap-3 border-y border-[var(--border-hairline)] py-8">
              <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                {scCopy.emptyTitle}
              </p>
              <p className="text-sm text-[var(--ink-secondary)]">{scCopy.emptyDescription}</p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-[2px] border border-[var(--border-hairline)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] hover:bg-[var(--bg-surface-container)] cursor-pointer"
              >
                {scCopy.clearFilters}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de ampliação e validação da credencial */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label={certCopy.closeAria}
                className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-container)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {selectedCert.imagem && !brokenImages[selectedCert.id] ? (
                <img
                  src={selectedCert.imagem}
                  alt={selectedCert.titulo}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)] object-cover"
                />
              ) : (
                <CertificateFallbackCover cert={selectedCert} />
              )}

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white/90 p-0.5 dark:bg-[#E6F0EC]/90">
                      <img
                        src={selectedCert.issuerLogo}
                        alt={selectedCert.issuer}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {selectedCert.issuer}
                    </span>
                    <span>·</span>
                    <span>{certCopy.categories[selectedCert.category]}</span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="font-display text-lg font-bold leading-snug text-[var(--ink-primary)] sm:text-xl"
                  >
                    {selectedCert.titulo}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{`${certCopy.issuedAt} ${selectedCert.data}`}</span>
                  </p>
                </div>

                {selectedCert.link && (
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90"
                  >
                    <span>{certCopy.validateCredential}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
