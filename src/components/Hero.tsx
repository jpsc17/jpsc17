import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { calculateAge } from '../utils/dateUtils';

interface HeroProps {
  totalProjects: number;
  liveProjectsCount: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ totalProjects, liveProjectsCount }: HeroProps) {
  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );

  return (
    <section id="inicio" className="relative z-10 scroll-mt-24 py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-slate-400 uppercase"
        >
          <span className="inline-flex h-2 w-2 rounded-full bg-[#00E599] shadow-[0_0_12px_#00E599]" />
          <span>
            {PROFILE.name} · {age} anos · Estudante de ADS &amp; Estagiário TI (SEDUC-PA)
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="max-w-5xl font-display text-[2.45rem] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]"
        >
          Back-end sólido, dados estruturados e evolução contínua em{' '}
          <span className="animate-gradient-text bg-gradient-to-r from-[#00E599] via-[#22D3EE] to-[#00E599] bg-clip-text text-transparent">
            Full-Stack
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          Estudante de Análise e Desenvolvimento de Sistemas (UNAMA) e estagiário de TI na
          SEDUC-PA atuando com extração, organização e automação de dados. Foco em Node.js,
          Express.js, SQLite, SQL e redes — explore{' '}
          <strong className="font-semibold text-white">{liveProjectsCount} aplicações</strong>{' '}
          ao vivo diretamente nesta página entre os{' '}
          <strong className="font-semibold text-white">{totalProjects} projetos</strong> da
          vitrine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-10 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#projetos"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-[#00E599] px-6 py-3.5 text-sm font-bold text-[#04120C] shadow-[0_0_32px_rgba(0,229,153,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#19F0A6] hover:shadow-[0_0_40px_rgba(0,229,153,0.38)] focus:outline-none focus:ring-2 focus:ring-[#00E599] focus:ring-offset-2 focus:ring-offset-[#060A14]"
          >
            <span>Explorar vitrine ao vivo</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0D1425]/90 px-5 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-[#131D35]"
          >
            <span>Entrar em contato</span>
          </a>

          <div className="flex items-center gap-2 sm:ml-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil no GitHub"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0D1425]/70 px-3.5 py-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil no LinkedIn"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0D1425]/70 px-3.5 py-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-sky-400"
            >
              <Linkedin className="h-4 w-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Enviar e-mail"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0D1425]/70 px-3.5 py-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-[#00E599]"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">E-mail</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
