import { ArrowDownRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';

interface HeroProps {
  totalProjects: number;
  liveProjectsCount: number;
  categoriesCount: number;
}

export function Hero({ totalProjects, liveProjectsCount, categoriesCount }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_58%)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Disponível para novos projetos e oportunidades</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            João Paulo Gomes
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-2 text-lg font-medium text-emerald-400 sm:text-xl">
            <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Engenheiro de Software · Full-Stack &amp; Inteligência de Dados</span>
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Projeto sistemas web escaláveis, plataformas GovTech e painéis de Business
            Intelligence que transformam dados complexos em decisões claras. Explore abaixo
            meus projetos em produção e teste cada interface ao vivo em diferentes viewports.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 transition-all hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#0B1120]"
            >
              <span>Explorar projetos</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="https://github.com/jpsc17"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800/80"
            >
              <Github className="h-4 w-4 text-slate-400" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800/80"
            >
              <Linkedin className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:Jppsc2005@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800/80"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              <span>E-mail</span>
            </a>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8 sm:max-w-xl sm:gap-8">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Projetos
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              {totalProjects}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Previews ao vivo
            </dt>
            <dd className="mt-1 text-2xl font-bold text-emerald-400 sm:text-3xl">
              {liveProjectsCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Especialidades
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              {categoriesCount}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
