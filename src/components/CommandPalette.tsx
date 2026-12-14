import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import type { Project } from '../types/project';
import { resolvePublicAsset } from '../utils/assetUrl';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onNotify: (message: string) => void;
}

interface CommandItem {
  id: string;
  group: 'navigation' | 'actions' | 'projects';
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  projects,
  onSelectProject,
  onNotify,
}: CommandPaletteProps) {
  const { lang, toggleLang } = useLanguage();
  const { toggleTheme } = useTheme();
  const copy = UI_COPY[lang].commandPalette;

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.location.hash = hash;
      }
    };

    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'navigation',
        label: copy.items.goHome,
        hint: '#inicio',
        keywords: 'inicio home top hero metricas',
        run: () => jumpTo('#inicio'),
      },
      {
        id: 'nav-journey',
        group: 'navigation',
        label: copy.items.goJourney,
        hint: '#jornada',
        keywords: 'jornada missoes seduc prosolar synapse',
        run: () => jumpTo('#jornada'),
      },
      {
        id: 'nav-ai',
        group: 'navigation',
        label: copy.items.goAi,
        hint: '#ia-assistente',
        keywords: 'ia ai assistente rag perguntas',
        run: () => jumpTo('#ia-assistente'),
      },
      {
        id: 'nav-projects',
        group: 'navigation',
        label: copy.items.goProjects,
        hint: '#projetos',
        keywords: 'projetos showcase vitrine preview',
        run: () => jumpTo('#projetos'),
      },
      {
        id: 'nav-skills',
        group: 'navigation',
        label: copy.items.goSkills,
        hint: '#habilidades',
        keywords: 'habilidades skills stack tecnologias',
        run: () => jumpTo('#habilidades'),
      },
      {
        id: 'nav-certs',
        group: 'navigation',
        label: copy.items.goCerts,
        hint: '#certificados',
        keywords: 'certificados certifications cisco dio 51 credenciais',
        run: () => jumpTo('#certificados'),
      },
      {
        id: 'nav-beyond',
        group: 'navigation',
        label: copy.items.goBeyond,
        hint: '#sobre',
        keywords: 'sobre beyond github spotify belem cop30 hackathon marcos',
        run: () => jumpTo('#sobre'),
      },
      {
        id: 'nav-contact',
        group: 'navigation',
        label: copy.items.goContact,
        hint: '#contato',
        keywords: 'contato contact email linkedin form',
        run: () => jumpTo('#contato'),
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'actions',
        label: copy.items.toggleTheme,
        hint: copy.actionHints.theme,
        keywords: 'tema theme dark light claro escuro',
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: copy.items.toggleLang,
        hint: copy.actionHints.lang,
        keywords: 'idioma language pt en portugues english',
        run: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        label: copy.items.copyEmail,
        hint: copy.actionHints.copy,
        keywords: 'email copiar jppsc2005 gmail',
        run: () => {
          void navigator.clipboard
            ?.writeText(PROFILE.email)
            .then(() => onNotify(UI_COPY[lang].contact.copiedLabel))
            .catch(() => {
              window.location.href = `mailto:${PROFILE.email}`;
            });
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'actions',
        label: copy.items.openResume,
        hint: copy.actionHints.pdf,
        keywords: 'curriculo resume pdf cv download',
        run: () => {
          window.open(resolvePublicAsset('/curriculo.pdf'), '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'projects',
      label: project.name,
      hint: project.liveUrl ? copy.actionHints.live : copy.actionHints.caseStudy,
      keywords: `${project.name} ${project.category} ${project.stack.join(' ')}`,
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    return [...navItems, ...actionItems, ...projectItems];
  }, [copy, lang, onClose, onNotify, onSelectProject, projects, toggleLang, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (filtered.length === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        filtered[selectedIndex]?.run();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, isOpen, onClose, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.dialogLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] px-4 py-3">
              <Terminal
                className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.placeholder}
                className="w-full border-0 bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-[2px] border border-[var(--border-hairline)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                {copy.escLabel}
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <div className="flex flex-col gap-0.5">
                  {filtered.map((item, idx) => {
                    const isActive = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-[2px] px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--bg-surface-container)] text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-container)]/60 hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span className="truncate font-medium">{item.label}</span>
                        <span
                          className={`shrink-0 font-mono text-xs ${
                            isActive
                              ? 'text-[var(--accent-primary)]'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="px-3 py-6 text-center font-mono text-xs text-[var(--ink-secondary)]">
                  {copy.empty}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
