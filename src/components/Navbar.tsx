import { Github, Linkedin, Mail } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#topo"
          className="group inline-flex items-center gap-2 text-base font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
            JP
          </span>
          <span className="hidden sm:inline">João Paulo Gomes</span>
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-4 sm:gap-7">
          <a
            href="#projetos"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
          >
            Projetos
          </a>
          <a
            href="#sobre"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
          >
            Sobre &amp; Stack
          </a>

          <div className="hidden h-4 w-px bg-slate-800 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/jpsc17"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-slate-100"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-slate-100"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:Jppsc2005@gmail.com"
              aria-label="Enviar e-mail"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-emerald-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
