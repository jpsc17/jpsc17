import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import certificadosData from '../data/certificados.json';
import { useGithubStats } from '../context/GithubStatsContext';
import { PROFILE } from '../data/profile';
import projectsData from '../data/projects.json';
import { resolvePublicAsset } from '../utils/assetUrl';
import { TechIcon } from './TechIcon';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CORE_STACK = ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'React', 'Next.js'];

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const { stats } = useGithubStats();

  const totalProjects = projectsData.length;
  const totalCommits = stats.summary.totalCommits;
  const totalCertificates = certificadosData.length;

  return (
    <section
      id="inicio"
      className="relative z-10 scroll-mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Coluna Esquerda: Identidade Direta */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="font-mono text-xs text-slate-400"
            >
              Desenvolvedor Full-Stack &amp; Dados · Belém, PA
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-3 font-display text-lg font-medium text-slate-200 sm:text-xl"
            >
              Sistemas web, APIs e pipelines de dados em produção.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              Estudante de Análise e Desenvolvimento de Sistemas na UNAMA e estagiário de TI na
              SEDUC-PA. Trabalho no dia a dia com Node.js, Python, TypeScript e SQL construindo
              sistemas internos, painéis analíticos e automações.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2DD4BF] px-5 py-3 text-sm font-bold text-[#04120C] transition-colors duration-200 hover:bg-[#5EEAD4] focus:outline-none focus:ring-2 focus:ring-[#2DD4BF] focus:ring-offset-2 focus:ring-offset-[#060A14]"
              >
                <span>Explorar vitrine ao vivo</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-transparent px-5 py-3 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-slate-500 hover:bg-[#0D1425]"
              >
                <span>Entrar em contato</span>
              </a>
            </motion.div>
          </div>

          {/* Coluna Direita: Bento Card de Perfil & Prova Real */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-700/60 bg-[#162032]/85 p-6">
              {/* Cabeçalho */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0B1221]">
                  {!avatarFailed ? (
                    <img
                      src={resolvePublicAsset('/foto-perfil.webp')}
                      alt={PROFILE.name}
                      loading="lazy"
                      decoding="async"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-label={PROFILE.name}
                      className="flex h-full w-full items-center justify-center bg-[#0B1221] font-display text-xl font-bold tracking-tight text-slate-100"
                    >
                      JP
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-white">
                    Estagiário de TI · SEDUC-PA
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    ADS · UNAMA (2024–2026)
                  </p>
                </div>
              </div>

              {/* Resumo de números reais */}
              <div className="my-5 grid grid-cols-3 gap-3 border-y border-slate-700/60 py-4 text-center">
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    {totalProjects}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">Projetos</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    {totalCommits}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">Commits</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    {totalCertificates}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">Certificados</p>
                </div>
              </div>

              {/* Rodapé do card */}
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-[#0B1221]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between pt-1">
                  <a
                    href="#metricas"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
                  >
                    <span>Ver métricas no GitHub</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
