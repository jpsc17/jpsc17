import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';

export function Footer() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#060A14] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-slate-100">João Paulo Gomes</p>
          <p className="mt-1 font-mono text-xs text-slate-400">{copy.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/jpsc17"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-slate-800 bg-[#0D1425] p-2.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-slate-800 bg-[#0D1425] p-2.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-sky-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:jppsc2005@gmail.com"
            aria-label="E-mail"
            className="rounded-xl border border-slate-800 bg-[#0D1425] p-2.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-[#00E599]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#inicio"
            aria-label={copy.backToTopAria}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1425] px-3.5 py-2.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:border-[#00E599]/40 hover:text-[#00E599]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{copy.topLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
