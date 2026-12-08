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
    widthClass: 'w-[768px] max-w-full rounded-xl border border-slate-700/80 shadow-2xl',
    icon: Tablet,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    sizeLabel: '375px',
    widthClass: 'w-[375px] max-w-full rounded-2xl border border-slate-700/80 shadow-2xl',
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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060D]/85 p-2 backdrop-blur-md sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex h-[94vh] w-full max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#060A14] shadow-[0_25px_100px_rgba(0,0,0,0.75)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Studio Browser Top Bar */}
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#0D1425] px-4 py-3">
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:flex-initial">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00E599]/80" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      id="preview-modal-title"
                      className="truncate font-display text-sm font-bold text-white sm:text-base"
                    >
                      {project.name}
                    </h2>
                  </div>
                  <p className="truncate font-mono text-[11px] text-slate-400">
                    {getCleanHostname(project.liveUrl)}
                  </p>
                </div>
              </div>

              {project.allowIframe && (
                <div
                  role="group"
                  aria-label="Selecionar tamanho de tela"
                  className="hidden items-center gap-1 rounded-xl border border-slate-800 bg-[#060A14] p-1 md:flex"
                >
                  {VIEWPORT_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = viewport === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setViewport(option.id)}
                        className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected ? 'text-[#00E599]' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="viewport-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg border border-[#00E599]/35 bg-[#00E599]/15"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{option.label}</span>
                        <span className="relative z-10 font-mono text-[10px] opacity-75">
                          {option.sizeLabel}
                        </span>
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
                    className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
                  >
                    <RotateCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                  </button>
                )}

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E599]/40 bg-[#00E599]/15 px-3 py-2 text-xs font-bold text-[#00E599] transition-colors hover:bg-[#00E599] hover:text-[#04120C]"
                >
                  <span>{copy.openNewTab}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.closeAria}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  <span className="hidden rounded border border-slate-700 px-1 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                    Esc
                  </span>
                </button>
              </div>
            </header>

            {/* Preview Stage */}
            <div className="relative flex flex-1 items-stretch justify-center overflow-auto bg-[#040710] p-0 sm:p-4">
              {project.allowIframe ? (
                <div
                  className={`relative h-full overflow-hidden bg-white transition-[width] duration-300 ease-out ${activeViewport.widthClass}`}
                >
                  {isLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060A14] p-6 text-center">
                      <div className="w-full max-w-md space-y-5">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00E599]/30 bg-[#00E599]/10 text-[#00E599]">
                          <Loader2 className="h-6 w-6 animate-spin" />
                        </div>
                        <div className="space-y-2">
                          <p className="font-display text-base font-semibold text-white">
                            {project.name}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-400">
                            {isSlowLoad ? copy.slowLoadText : copy.loadingText}
                          </p>
                        </div>

                        <div className="space-y-3 rounded-xl border border-slate-800 bg-[#0D1425] p-4">
                          <div className="animate-shimmer h-3 w-2/3 rounded bg-slate-800" />
                          <div className="animate-shimmer h-3 w-full rounded bg-slate-800/80" />
                          <div className="animate-shimmer h-3 w-4/5 rounded bg-slate-800/60" />
                        </div>

                        {isSlowLoad && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#00E599] px-4 py-2.5 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
                          >
                            <span>{copy.openNewTab}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <iframe
                    key={`${project.id}-${reloadKey}`}
                    src={project.liveUrl}
                    title={`Preview interativo de ${project.name}`}
                    onLoad={() => setIsLoading(false)}
                    className="h-full w-full border-0 bg-white"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  />
                </div>
              ) : (
                <div className="flex w-full items-center justify-center p-4">
                  <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0D1425] p-7 text-center shadow-2xl sm:p-9">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                      <ShieldAlert className="h-6 w-6" />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {copy.blockedTitle}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {enProject?.iframeBlockedReason ||
                        project.iframeBlockedReason ||
                        copy.blockedFallback}
                    </p>

                    <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/60 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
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
                        className="inline-flex items-center gap-2 rounded-xl bg-[#00E599] px-5 py-2.5 text-sm font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
                      >
                        <span>{copy.openNewTab}</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>

                      {!project.isPrivate && project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800"
                        >
                          <Github className="h-4 w-4 text-slate-400" />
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
