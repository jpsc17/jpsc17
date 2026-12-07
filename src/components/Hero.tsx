import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { DevCard } from './DevCard';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative z-10 scroll-mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Coluna Esquerda: Boas-vindas & Identidade */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="font-mono text-xs text-slate-400"
            >
              &gt; Olá, seja bem-vindo(a) · Sessão ativa
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem]"
            >
              {`Eu sou o ${PROFILE.name}.`}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-3 font-display text-lg font-medium text-slate-200 sm:text-xl"
            >
              Desenvolvedor Full-Stack &amp; Dados — construindo sistemas web, APIs e pipelines em
              produção.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              Estudante de Análise e Desenvolvimento de Sistemas na UNAMA e estagiário de TI na
              SEDUC-PA. Aqui você pode acompanhar minha trajetória como uma jornada de desafios
              técnicos reais e testar meus projetos rodando ao vivo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#jornada"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2DD4BF] px-5 py-3 text-sm font-bold text-[#04120C] transition-colors duration-200 hover:bg-[#5EEAD4] focus:outline-none focus:ring-2 focus:ring-[#2DD4BF] focus:ring-offset-2 focus:ring-offset-[#060A14]"
              >
                <span>Iniciar jornada</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-transparent px-5 py-3 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-slate-500 hover:bg-[#0D1425]"
              >
                <span>Explorar vitrine ao vivo</span>
              </a>
            </motion.div>
          </div>

          {/* Coluna Direita: Ficha de Operador (Dark Foil Developer Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <DevCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
