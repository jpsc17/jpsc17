import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';

export function Footer() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="text-[13px] text-[var(--ink-secondary)]">{copy.copyright}</span>

        <div className="flex items-center gap-5">
          <span className="font-mono text-xs text-[var(--ink-secondary)]">{copy.subtitle}</span>
          <a
            href="#inicio"
            aria-label={copy.backToTopAria}
            className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.topLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
