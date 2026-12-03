import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Search,
  Server,
  X,
} from 'lucide-react';
import {
  DIO_CERTIFICATES,
  DIO_CERT_AREAS,
  type DioCertArea,
} from '../data/dioCertificates';

type AreaFilter = 'Todos' | DioCertArea;

const DEFAULT_VISIBLE_COUNT = 8;

const AREA_META: Record<
  DioCertArea,
  {
    icon: typeof Database;
    badgeClass: string;
    iconClass: string;
  }
> = {
  'Dados, IA e Excel': {
    icon: Database,
    badgeClass: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
    iconClass: 'text-cyan-300',
  },
  'Node.js e Mobile': {
    icon: Server,
    badgeClass: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    iconClass: 'text-emerald-300',
  },
  'Python, Java e Fundamentos': {
    icon: Code2,
    badgeClass: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
    iconClass: 'text-indigo-300',
  },
};

export function DioCertificatesCatalog() {
  const [selectedArea, setSelectedArea] = useState<AreaFilter>('Todos');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const countsByArea = useMemo(() => {
    const counts: Record<AreaFilter, number> = {
      Todos: DIO_CERTIFICATES.length,
      'Dados, IA e Excel': 0,
      'Node.js e Mobile': 0,
      'Python, Java e Fundamentos': 0,
    };

    for (const cert of DIO_CERTIFICATES) {
      counts[cert.area] += 1;
    }

    return counts;
  }, []);

  const filteredCertificates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return DIO_CERTIFICATES.filter((cert) => {
      if (selectedArea !== 'Todos' && cert.area !== selectedArea) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        cert.title.toLowerCase().includes(normalizedQuery) ||
        cert.area.toLowerCase().includes(normalizedQuery) ||
        cert.date.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedArea, query]);

  const isFiltering = selectedArea !== 'Todos' || query.trim().length > 0;
  const visibleCertificates =
    expanded || isFiltering
      ? filteredCertificates
      : filteredCertificates.slice(0, DEFAULT_VISIBLE_COUNT);

  const remainingCount = Math.max(
    0,
    filteredCertificates.length - DEFAULT_VISIBLE_COUNT
  );

  const tabs: readonly AreaFilter[] = ['Todos', ...DIO_CERT_AREAS];

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-emerald-300">
            <BadgeCheck className="h-3.5 w-3.5" />
            <span>Trilhas e Cursos DIO ({DIO_CERTIFICATES.length})</span>
          </div>
          <h4 className="mt-1.5 text-lg font-semibold text-white">
            Catálogo completo de certificações técnicas
          </h4>
          <p className="mt-1 text-sm text-slate-400">
            Formação prática em Dados, IA, Excel, Node.js, Mobile, Python, Java e Git.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar por curso, stack ou data..."
            aria-label="Filtrar certificados da DIO"
            className="w-full rounded-xl border border-white/10 bg-[#060A14]/90 py-2.5 pl-9 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar busca de certificados"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = selectedArea === tab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setSelectedArea(tab);
                setExpanded(false);
              }}
              className={`relative rounded-xl border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                isActive
                  ? 'border-emerald-400/40 text-emerald-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dio-cert-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-emerald-400/12"
                />
              )}
              <span>
                {tab}{' '}
                <span className="font-mono text-xs text-slate-400">
                  ({countsByArea[tab]})
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {filteredCertificates.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-[#060A14]/60 p-6 text-center text-sm text-slate-400">
          Nenhum certificado encontrado para &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleCertificates.map((cert) => {
            const meta = AREA_META[cert.area];
            const AreaIcon = meta.icon;

            return (
              <div
                key={`${cert.area}-${cert.title}-${cert.date}`}
                className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#060A14]/75 p-4 transition hover:border-white/20 hover:bg-[#091020]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                    <AreaIcon className={`h-4 w-4 ${meta.iconClass}`} />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-sm font-medium leading-snug text-slate-100 group-hover:text-white">
                      {cert.title}
                    </h5>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                      >
                        {cert.area}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300">
                  {cert.date}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {!isFiltering && remainingCount > 0 && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-4 w-4" />
                <span>Recolher lista</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                <span>Mostrar todos os {filteredCertificates.length} certificados</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
