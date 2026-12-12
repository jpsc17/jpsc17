import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Loader2,
  Monitor,
  RotateCw,
  ShieldAlert,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS_EN, UI_COPY } from '../i18n/translations';
import type { Project } from '../types/project';

interface LivePreviewModalProps {
  project: Project | null;
  onClose: () => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_OPTIONS: Array<{
  id: ViewportMode;
  label: string;
  sizeLabel: string;
  widthClass: string;
  icon: typeof Monitor;
}> = [
  {
    id: 'desktop',
    label: 'Desktop',
    sizeLabel: '100%',
    widthClass: 'w-full',
    icon: Monitor,
  },
  {
    id: 'tablet',
    label: 'Tablet',
    sizeLabel: '768px',
    widthClass: 'w-[768px] max-w-full rounded-[2px] border border-[var(--border-hairline)]',
    icon: Tablet,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    sizeLabel: '375px',
    widthClass: 'w-[375px] max-w-full rounded-[2px] border border-[var(--border-hairline)]',
    icon: Smartphone,
  },
];

function getCleanHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function LivePreviewModal({ project, onClose }: LivePreviewModalProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].projects.modal;
  const enProject = project && lang === 'en' ? PROJECTS_EN[project.id] : undefined;

  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [isSlowLoad, setIsSlowLoad] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!project) return;

    setViewport('desktop');
    setIsLoading(project.allowIframe);
    setIsSlowLoad(false);
    setReloadKey(0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project?.allowIframe || !isLoading) {
      setIsSlowLoad(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsSlowLoad(true);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [project, isLoading, reloadKey]);

  const activeViewport =
    VIEWPORT_OPTIONS.find((option) => option.id === viewport) ?? VIEWPORT_OPTIONS[0];

  const handleReload = () => {
    setIsLoading(true);
    setIsSlowLoad(false);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-2 backdrop-blur-xs sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="flex h-[94vh] w-full max-w-[96vw] flex-col overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Barra Editorial */}
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
              <div className="min-w-0 flex-1 sm:flex-initial">
                <h2
                  id="preview-modal-title"
                  className="truncate font-display text-sm font-bold text-[var(--ink-primary)] sm:text-base"
                >
                  {project.name}
                </h2>
                <p className="truncate font-mono text-[11px] text-[var(--ink-secondary)]">
                  {getCleanHostname(project.liveUrl)}
                </p>
              </div>

              {project.allowIframe && (
                <div
                  role="group"
                  aria-label="Viewport"
                  className="hidden items-center gap-1 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] p-0.5 md:flex"
                >
                  {VIEWPORT_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = viewport === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setViewport(option.id)}
                        className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)]'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{option.label}</span>
                        <span className="font-mono text-[10px] opacity-75">{option.sizeLabel}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center gap-2">
                {project.allowIframe && (
                  <button
                    type="button"
                    onClick={handleReload}
                    title={copy.reloadAria}
                    aria-label={copy.reloadAria}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-container)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <RotateCw
                      className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                )}

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[2px] bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90"
                >
                  <span>{copy.openNewTab}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.closeAria}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-container)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden font-mono text-[10px] sm:inline">ESC</span>
                </button>
              </div>
            </header>

            {/* Preview Stage */}
            <div className="relative flex flex-1 items-stretch justify-center overflow-auto bg-[var(--bg-surface-container)] p-0 sm:p-4">
              {project.allowIframe ? (
                <div
                  className={`relative h-full overflow-hidden bg-white transition-[width] duration-300 ease-out ${activeViewport.widthClass}`}
                >
                  {isLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[var(--bg-canvas)] p-6 text-center">
                      <div className="w-full max-w-md space-y-4">
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        </div>
                        <div className="space-y-1.5">
                          <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                            {project.name}
                          </p>
                          <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {isSlowLoad ? copy.slowLoadText : copy.loadingText}
                          </p>
                        </div>

                        {isSlowLoad && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90"
                          >
                            <span>{copy.openNewTab}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <iframe
                    key={`${project.id}-${reloadKey}`}
                    src={project.liveUrl}
                    title={project.name}
                    onLoad={() => setIsLoading(false)}
                    className="h-full w-full border-0 bg-white"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  />
                </div>
              ) : (
                <div className="flex w-full items-center justify-center p-4">
                  <div className="w-full max-w-lg rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 text-center sm:p-9">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[2px] bg-[var(--amber-tint)] text-[var(--on-amber-tint)]">
                      <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-primary)]">
                      {copy.blockedTitle}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {enProject?.iframeBlockedReason ||
                        project.iframeBlockedReason ||
                        copy.blockedFallback}
                    </p>

                    <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-[var(--border-hairline)] px-2.5 py-0.5 font-mono text-xs text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90"
                      >
                        <span>{copy.openNewTab}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>

                      {!project.isPrivate && project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-hairline)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-container)]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>{copy.repository}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
