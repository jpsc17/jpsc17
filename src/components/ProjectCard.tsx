import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS_EN, UI_COPY } from '../i18n/translations';
import type { Project, ProjectCategory } from '../types/project';
import { resolvePublicAsset } from '../utils/assetUrl';
import { BonificacaoMiniCover } from './covers/BonificacaoMiniCover';
import { DesignacoesMiniCover } from './covers/DesignacoesMiniCover';
import { FundefMiniCover } from './covers/FundefMiniCover';

interface ProjectCardProps {
  project: Project;
  onPreview: (project: Project) => void;
  onViewArchitecture: (project: Project) => void;
  index: number;
}

const MAX_VISIBLE_STACK = 5;
const DESKTOP_VIEWPORT_WIDTH = 1280;
const DESKTOP_VIEWPORT_HEIGHT = 800;

function EditorialDiagramCover({ project }: { project: Project }) {
  const category: ProjectCategory = project.category;

  if (project.id === 'sistema-seduc') {
    const heights = ['28%', '56%', '74%', '92%'];
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
          <span>ETL · SEDUC-PA</span>
          <span className="font-medium text-[var(--accent-primary)] tabular-nums">972 escolas</span>
        </div>
        <div className="grid h-20 grid-cols-4 items-end gap-1.5 pt-2">
          {heights.map((h, i) => (
            <div
              key={i}
              style={{ height: h }}
              className={`rounded-[2px] ${
                i === 3 ? 'bg-[var(--accent-primary)]' : 'bg-[var(--teal-tint)]'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'gestao-designacoes-seduc') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
          <span>GovTech · NextAuth</span>
          <span className="font-medium text-[var(--accent-primary)]">20 regionais</span>
        </div>
        <div className="space-y-2 pt-2 font-mono text-xs text-[var(--ink-secondary)]">
          <div className="border-l-2 border-l-[var(--accent-primary)] pl-2.5 text-[var(--ink-primary)]">
            Escolar · DRE · Sede
          </div>
          <div className="border-l-2 border-l-[var(--border-hairline)] pl-2.5">
            PostgreSQL · Drizzle ORM
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'ponto-sagep-seduc') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
          <span>Rust · Axum 0.8</span>
          <span className="rounded-[2px] bg-[var(--amber-tint)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--on-amber-tint)]">
            CORPORATIVO
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-2">
          <div className="h-2 rounded-[2px] bg-[var(--accent-primary)]" />
          <div className="h-2 rounded-[2px] bg-[var(--teal-tint)]" />
          <div className="h-2 rounded-[2px] bg-[var(--bg-surface-container)]" />
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
          <span>UTC-3 Auditável</span>
          <span>SHA-256</span>
        </div>
      </div>
    );
  }

  if (category === 'Dados & BI') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
          <span>Analytics · BI</span>
          <span className="text-[var(--accent-primary)]">KPI · ETL</span>
        </div>
        <div className="grid h-16 grid-cols-2 items-center gap-2">
          <div className="h-10 rounded-[2px] bg-[var(--amber-tint)]" />
          <div className="h-10 rounded-[2px] bg-[var(--teal-tint)]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4">
      <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-secondary)]">
        <span>{category}</span>
        <span className="text-[var(--accent-primary)]">UI · System</span>
      </div>
      <div className="flex items-center gap-2.5 pt-2">
        <div className="h-9 w-9 shrink-0 rounded-[2px] bg-[var(--teal-tint)]" />
        <div className="flex-1 space-y-1.5">
          <div className="h-2.5 w-3/4 rounded-[2px] bg-[var(--bg-surface-container)]" />
          <div className="h-2.5 w-1/2 rounded-[2px] bg-[var(--bg-surface-container)]" />
        </div>
      </div>
    </div>
  );
}

function ProjectCover({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const cardCopy = UI_COPY[lang].projects.card;
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const isDesignacoesMini = project.id === 'gestao-designacoes-seduc';
  const isBonificacaoMini = project.id === 'sistema-seduc';
  const isFundefMini = project.id === 'auditoria-fundef-seduc';
  const hasThumbnail = Boolean(project.thumbnail) && !thumbError;
  const hasLiveIframe =
    !isDesignacoesMini &&
    !isBonificacaoMini &&
    !isFundefMini &&
    !project.thumbnail &&
    !project.disableCoverIframe &&
    Boolean(project.liveUrl) &&
    project.allowIframe;
  const hasLiveUrl = Boolean(project.liveUrl);

  useEffect(() => {
    setThumbError(false);
  }, [project.thumbnail]);

  useEffect(() => {
    if (!hasLiveIframe) return;
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / DESKTOP_VIEWPORT_WIDTH);
      }
    };

    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [hasLiveIframe]);

  const ariaLabel = hasLiveUrl
    ? `${cardCopy.coverAriaPrefix} ${project.name}`
    : `${cardCopy.coverCaseAriaPrefix} ${project.name}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="group/cover relative block w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
    >
      <div ref={containerRef} className="relative aspect-[16/10] w-full overflow-hidden">
        {isDesignacoesMini ? (
          <DesignacoesMiniCover prefersReduced={Boolean(prefersReduced)} />
        ) : isBonificacaoMini ? (
          <BonificacaoMiniCover prefersReduced={Boolean(prefersReduced)} />
        ) : isFundefMini ? (
          <FundefMiniCover prefersReduced={Boolean(prefersReduced)} />
        ) : hasThumbnail && project.thumbnail ? (
          <>
            <img
              src={resolvePublicAsset(project.thumbnail)}
              alt={project.name}
              loading="lazy"
              decoding="async"
              onError={() => setThumbError(true)}
              className={`h-full w-full object-cover object-top ${
                prefersReduced
                  ? ''
                  : 'transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--bg-canvas)]/55 via-transparent to-transparent"
            />
          </>
        ) : hasLiveIframe ? (
          <>
            {!iframeLoaded && (
              <div
                aria-hidden="true"
                className="animate-shimmer absolute inset-0 z-10 flex flex-col justify-between bg-[var(--bg-surface)] p-4"
              >
                <div className="h-2.5 w-1/3 rounded-[2px] bg-[var(--bg-surface-container)]" />
                <div className="space-y-2">
                  <div className="h-3 w-2/3 rounded-[2px] bg-[var(--bg-surface-container)]" />
                  <div className="h-2.5 w-1/2 rounded-[2px] bg-[var(--bg-surface-container)]" />
                </div>
              </div>
            )}

            <iframe
              src={project.liveUrl}
              title={project.name}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              onLoad={() => setIframeLoaded(true)}
              sandbox="allow-scripts allow-same-origin"
              style={{
                width: `${DESKTOP_VIEWPORT_WIDTH}px`,
                height: `${DESKTOP_VIEWPORT_HEIGHT}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              className={`pointer-events-none block border-0 bg-white transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <EditorialDiagramCover project={project} />
        )}
      </div>
    </button>
  );
}

export function ProjectCard({
  project,
  onPreview,
  onViewArchitecture,
  index,
}: ProjectCardProps) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const projectsCopy = UI_COPY[lang].projects;
  const cardCopy = projectsCopy.card;
  const enProject = lang === 'en' ? PROJECTS_EN[project.id] : undefined;

  const hasLiveUrl = Boolean(project.liveUrl);
  const visibleStack = project.stack.slice(0, MAX_VISIBLE_STACK);
  const remainingCount = project.stack.length - visibleStack.length;

  const handlePrimaryAction = () => {
    if (hasLiveUrl) {
      onPreview(project);
    } else {
      onViewArchitecture(project);
    }
  };

  return (
    <motion.article
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
      transition={{
        duration: prefersReduced ? 0 : 0.52,
        delay: prefersReduced ? 0 : (index % 6) * 0.065,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex h-full flex-col gap-3.5"
    >
      <ProjectCover project={project} onClick={handlePrimaryAction} />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {project.id.includes('seduc') && (
            <span
              title="SEDUC-PA"
              className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white/90 p-0.5 dark:bg-[#E6F0EC]/90"
            >
              <img
                src={seducLogo}
                alt="SEDUC-PA"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
          )}
          <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
            {`${projectsCopy.categories[project.category]} · ${
              hasLiveUrl ? cardCopy.liveBadge : cardCopy.enterpriseBadge
            }`}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          {project.name}
        </h3>
        <p className="text-sm font-medium leading-snug text-[var(--ink-primary)]">
          {enProject?.tagline ?? project.tagline}
        </p>
        <p className="mt-0.5 line-clamp-3 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
          {enProject?.description ?? project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {visibleStack.map((tech) => (
          <span
            key={tech}
            className="rounded-[2px] border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
          >
            {tech}
          </span>
        ))}
        {remainingCount > 0 && (
          <span className="rounded-[2px] border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
            {`+${remainingCount}`}
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-3">
        <button
          type="button"
          onClick={handlePrimaryAction}
          className="group inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline cursor-pointer"
        >
          <span>{hasLiveUrl ? cardCopy.livePreviewButton : cardCopy.architectureButton}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        {!project.isPrivate && project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)] hover:underline"
          >
            <span>{cardCopy.codeButton}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        ) : (
          <span
            title={cardCopy.privateRepoTitle}
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)]"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>{cardCopy.privateRepoBadge}</span>
          </span>
        )}
      </div>
    </motion.article>
  );
}
