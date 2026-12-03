import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Cloud,
  Copy,
  Database,
  Layout,
  Mail,
  Server,
} from 'lucide-react';

const EMAIL = 'Jppsc2005@gmail.com';

const STACK_AREAS = [
  {
    title: 'Front-end & UI/UX',
    description: 'Interfaces responsivas, acessíveis e orientadas a conversão.',
    icon: Layout,
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'TanStack Start',
      'Vite',
      'Tailwind CSS',
      'Radix UI',
      'Recharts',
      'Figma',
    ],
  },
  {
    title: 'Back-end & APIs',
    description: 'Serviços robustos, autenticação segura e alta performance.',
    icon: Server,
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'Rust (Axum)',
      'Node.js',
      'NestJS',
      'SQLx',
      'JWT & NextAuth',
    ],
  },
  {
    title: 'Dados, BI & Bancos',
    description: 'Pipelines ETL, modelagem relacional e painéis executivos.',
    icon: Database,
    items: [
      'PostgreSQL',
      'PLpgSQL',
      'Drizzle ORM',
      'SQLAlchemy',
      'Pandas',
      'Chart.js',
      'Power BI',
      'Looker Studio',
    ],
  },
  {
    title: 'Infra, Deploy & Automação',
    description: 'Entrega contínua, containers e automação de fluxos.',
    icon: Cloud,
    items: [
      'Docker',
      'Vercel',
      'GitHub Pages',
      'Render',
      'Railway',
      'Git & GitHub',
      'Google Apps Script',
    ],
  },
];

export function AboutStack() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="sobre"
      className="relative z-10 border-t border-slate-800/80 bg-[#080E1C]/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-flow-dense grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Editorial narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-7 sm:p-9 lg:col-span-7"
          >
            <span className="font-mono text-xs font-semibold tracking-widest text-[#00E599] uppercase">
              Sobre &amp; Engenharia
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Arquitetura limpa, dados acionáveis e precisão visual
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                Atuo na construção de sistemas completos — do desenho da experiência de uso e
                arquitetura front-end até APIs resilientes, bancos PostgreSQL e pipelines de
                auditoria e tratamento de dados.
              </p>
              <p>
                Tenho experiência prática entregando plataformas{' '}
                <strong className="font-semibold text-white">GovTech</strong> para a rede
                estadual de ensino (SEDUC-PA), aplicações comerciais em tempo real e painéis
                executivos voltados à tomada de decisão.
              </p>
            </div>

            <blockquote className="mt-6 rounded-xl border border-slate-800 bg-[#060A14]/80 p-4 text-sm italic text-slate-300">
              “Excelência em engenharia não é sobre escrever mais código — é sobre resolver os
              problemas certos, da forma certa, no momento certo.”
            </blockquote>
          </motion.div>

          {/* Interactive Contact Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#00E599]/25 bg-gradient-to-br from-[#0D1425] via-[#0B1622] to-[#081A18] p-7 sm:p-9 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#00E599]/10 blur-2xl"
            />

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/30 bg-[#00E599]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#00E599]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] animate-pulse" />
                <span>Aberto a projetos &amp; oportunidades</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                Vamos construir algo sólido juntos?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Disponível para atuação Full-Stack, engenharia de dados, painéis analíticos e
                produtos digitais sob medida.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-[#060A14]/90 px-4 py-3 text-left transition-all hover:border-[#00E599]/50 cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Copiar e-mail direto
                  </span>
                  <span className="block truncate font-mono text-xs font-medium text-slate-100 sm:text-sm">
                    {EMAIL}
                  </span>
                </div>
                <span className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00E599]/15 text-[#00E599]">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>

              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00E599] px-5 py-3 text-sm font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
              >
                <Mail className="h-4 w-4" />
                <span>Enviar mensagem agora</span>
              </a>
            </div>
          </motion.div>

          {/* 4 Domain Bento Cards (4 x 3 cols = 12 cols gapless) */}
          {STACK_AREAS.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group rounded-2xl border border-slate-800/90 bg-[#0D1425]/85 p-5 transition-colors duration-200 hover:border-[#00E599]/35 lg:col-span-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      {area.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {area.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-700/60 bg-slate-900/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
