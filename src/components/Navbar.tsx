import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { UI_COPY } from '../i18n/translations';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = UI_COPY[lang].navbar;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-4 backdrop-blur-sm transition-colors duration-200 sm:px-6">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 py-3.5"
      >
        {/* Esquerda: Monograma arquitetural JP + Nome */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2 rounded-[2px] pr-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[var(--ink-primary)] text-[var(--bg-surface)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8 6V14.5C8 16.433 6.433 18 4.5 18H4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M13 18V6H16.5C18.433 6 20 7.567 20 9.5C20 11.433 18.433 13 16.5 13H13"
                stroke="#2DD4BF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            João Paulo
          </span>
        </a>

        {/* Centro: Links enxutos em linha única no desktop (lg+) para manter 768px sem aperto/overflow */}
        <div className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7">
          <a
            href="#sobre"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.about}
          </a>
          <a
            href="#jornada"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.journey}
          </a>
          <a
            href="#projetos"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.projects}
          </a>
          <a
            href="#habilidades"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.skills}
          </a>
          <a
            href="#certificados"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.certificates}
          </a>
          <a
            href="#contato"
            className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          >
            {copy.contact}
          </a>
        </div>

        {/* Direita: PT | EN, Tema Claro/Escuro, ✦ IA, > ⌘K */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={copy.langToggleLabel}
            className="inline-flex items-center rounded-[2px] border border-[var(--border-hairline)]"
          >
            <button
              type="button"
              onClick={() => setLang('pt')}
              aria-pressed={lang === 'pt'}
              className={`px-2 py-1 font-mono text-xs font-medium transition-colors duration-150 cursor-pointer ${
                lang === 'pt'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`border-l border-[var(--border-hairline)] px-2 py-1 font-mono text-xs font-medium transition-colors duration-150 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? copy.themeToggleToLight : copy.themeToggleToDark}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--bg-surface-container)] hover:text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#ia-assistente"
            className="inline-flex items-center whitespace-nowrap rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-2 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface-container)]"
          >
            {copy.aiTrigger}
          </a>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label={copy.cmdPaletteAria}
            className="inline-flex items-center whitespace-nowrap rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-2 py-1 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface-container)] cursor-pointer"
          >
            &gt; ⌘K
          </button>
        </div>
      </nav>
    </header>
  );
}
