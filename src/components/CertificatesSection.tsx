import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import ciscoLogo from '../assets/institutions/cisco.png';
import dioLogo from '../assets/institutions/dio.png';
import { useLanguage } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';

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
type CertificateIssuer = 'Cisco' | 'DIO';

interface CategorizedCertificate extends RawCertificate {
  id: string;
  category: CertificateCategory;
  issuer: CertificateIssuer;
  issuerLogo: string;
}

const CATEGORIES: CategoryFilter[] = [
  'Todos',
  'Redes e Segurança',
  'Dados, IA e Excel',
  'Node.js e Mobile',
  'Python, Java e Fundamentos',
];

const INITIAL_VISIBLE_COUNT = 6;

const NETWORK_SECURITY_PATTERN =
  /\b(cisco|network|security|redes|segurança)\b/i;
const NODE_MOBILE_PATTERN =
  /\b(node(\.js)?|npm|mobile|meutudo|commonjs|ecmascript|mario kart|shopee)\b/i;
const DATA_AI_EXCEL_PATTERN =
  /\b(excel|ia|ai|inteligência artificial|dados|dashboards?|copilot|sql|power query|etl|reclame aqui|imposto de renda|investimentos|prompts?)\b/i;

function categorizeCertificate(titulo: string): CertificateCategory {
  if (NETWORK_SECURITY_PATTERN.test(titulo)) {
    return 'Redes e Segurança';
  }
  if (NODE_MOBILE_PATTERN.test(titulo)) {
    return 'Node.js e Mobile';
  }
  if (DATA_AI_EXCEL_PATTERN.test(titulo)) {
    return 'Dados, IA e Excel';
  }
  return 'Python, Java e Fundamentos';
}

function detectIssuer(cert: RawCertificate): {
  issuer: CertificateIssuer;
  issuerLogo: string;
} {
  const isCisco =
    NETWORK_SECURITY_PATTERN.test(cert.titulo) ||
    Boolean(cert.link && cert.link.includes('credly.com'));
  if (isCisco) {
    return { issuer: 'Cisco', issuerLogo: ciscoLogo };
  }
  return { issuer: 'DIO', issuerLogo: dioLogo };
}

const CERTIFICATES: CategorizedCertificate[] = (certificadosData as RawCertificate[]).map(
  (cert, index) => {
    const { issuer, issuerLogo } = detectIssuer(cert);
    return {
      ...cert,
      id: `cert-${index}`,
      category: categorizeCertificate(cert.titulo),
      issuer,
      issuerLogo,
    };
  },
);

function CertificateFallbackCover({
  cert,
  enlarged = false,
}: {
  cert: CategorizedCertificate;
  enlarged?: boolean;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].certificates;

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden bg-[#041527] px-6 text-center ${
        enlarged ? 'rounded-xl border border-slate-800/90' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(27,160,215,0.22),transparent_70%)]"
      />
      <div className="relative z-10 flex items-center gap-3">
        <img
          src={cert.issuerLogo}
          alt={cert.issuer}
          loading="lazy"
          decoding="async"
          className={`rounded-xl object-contain transition-transform duration-500 ease-out ${
            enlarged ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-16 w-16 group-hover:scale-105'
          }`}
        />
      </div>
      <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-sky-300/90 uppercase">
        <ShieldCheck className="h-3.5 w-3.5 text-[#00E599]" />
        <span>{`${cert.issuer} · ${copy.verifiedCredential}`}</span>
      </div>
      <p
        className={`relative z-10 mt-1.5 max-w-md font-display font-semibold text-slate-200 line-clamp-2 ${
          enlarged ? 'text-sm sm:text-base' : 'text-xs'
        }`}
      >
        {cert.titulo}
      </p>
    </div>
  );
}

export function CertificatesSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].certificates;

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todos');
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CategorizedCertificate | null>(null);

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

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'Todos') {
      return CERTIFICATES;
    }
    return CERTIFICATES.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  const visibleCertificates = isExpanded
    ? filteredCertificates
    : filteredCertificates.slice(0, INITIAL_VISIBLE_COUNT);

  const canExpand = filteredCertificates.length > INITIAL_VISIBLE_COUNT;

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const handleSelectCategory = (category: CategoryFilter) => {
    setSelectedCategory(category);
    setIsExpanded(false);
  };

  return (
    <section
      id="certificados"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 bg-[#060A14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="font-mono text-xs text-slate-400">
              {copy.showingPrefix}{' '}
              <span className="font-semibold text-white">{visibleCertificates.length}</span>{' '}
              {copy.showingMiddle}{' '}
              <span className="font-semibold text-white">{filteredCertificates.length}</span>
            </p>
            <a
              href={`${PROFILE.linkedinUrl}details/certifications/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:text-[#00E599]"
            >
              <span>{copy.viewLinkedin}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center">
          <div
            role="tablist"
            aria-label="Filtrar certificados por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-800/90 bg-[#0B1221]/80 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    isActive ? 'text-[#04120C]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#00E599]"
                    />
                  )}
                  <span className="relative z-10">{copy.categories[category]}</span>
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? 'bg-[#04120C]/15 text-[#04120C]'
                        : 'bg-slate-800/90 text-slate-400'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Responsive Grid */}
        <motion.div
          id="certificates-grid"
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCertificates.map((cert, index) => (
              <motion.button
                key={cert.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(index * 0.03, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedCert(cert)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 text-left transition-colors duration-200 hover:border-[#00E599]/40 focus:outline-none focus:ring-2 focus:ring-[#00E599]/50 cursor-pointer"
              >
                <div className="overflow-hidden border-b border-slate-800/80 bg-[#080E1C]">
                  {cert.imagem ? (
                    <img
                      src={cert.imagem}
                      alt={cert.titulo}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <CertificateFallbackCover cert={cert} />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-white transition-colors group-hover:text-[#00E599]">
                    {cert.titulo}
                  </h3>

                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <img
                        src={cert.issuerLogo}
                        alt={cert.issuer}
                        loading="lazy"
                        decoding="async"
                        className="h-5 w-5 rounded-md object-cover"
                      />
                      <span className="font-semibold text-slate-200">{cert.issuer}</span>
                      <span className="text-slate-600">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#00E599]/80" />
                        <span>{cert.data}</span>
                      </span>
                    </span>
                    <ZoomIn className="h-4 w-4 shrink-0 text-slate-500 opacity-0 transition-all duration-200 group-hover:text-[#00E599] group-hover:opacity-100" />
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination / Expand Toggle */}
        {canExpand && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="certificates-grid"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0D1425] px-5 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00E599]/45 hover:bg-[#131D35] hover:text-[#00E599] cursor-pointer"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  <span>{copy.showLess}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  <span>{`${copy.showAllPrefix} (${filteredCertificates.length})`}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060D]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0D1425] p-5 shadow-[0_25px_100px_rgba(0,0,0,0.75)] sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label={copy.closeAria}
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-[#060A14]/90 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedCert.imagem ? (
                <img
                  src={selectedCert.imagem}
                  alt={selectedCert.titulo}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-xl border border-slate-800/90 bg-[#080E1C] object-cover"
                />
              ) : (
                <CertificateFallbackCover cert={selectedCert} enlarged />
              )}

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                    <img
                      src={selectedCert.issuerLogo}
                      alt={selectedCert.issuer}
                      loading="lazy"
                      decoding="async"
                      className="h-5 w-5 rounded-md object-cover"
                    />
                    <span className="font-semibold text-white">{selectedCert.issuer}</span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="font-display text-lg font-bold leading-snug text-white sm:text-xl"
                  >
                    {selectedCert.titulo}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#00E599]" />
                    <span>{`${copy.issuedAt} ${selectedCert.data}`}</span>
                  </p>
                </div>

                {selectedCert.link && (
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#00E599] px-4 py-2.5 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
                  >
                    <span>{copy.validateCredential}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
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
