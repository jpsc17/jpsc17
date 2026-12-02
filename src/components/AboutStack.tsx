import { Cloud, Database, Layout, Server } from 'lucide-react';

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
  return (
    <section
      id="sobre"
      className="border-t border-slate-800/80 bg-[#0D1426]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Sobre &amp; Stack
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engenharia limpa, dados acionáveis e foco no usuário
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                Atuo na construção de sistemas completos — desde o desenho da experiência de
                uso e arquitetura front-end até APIs resilientes, bancos PostgreSQL e pipelines
                de tratamento de dados.
              </p>
              <p>
                Tenho experiência prática no desenvolvimento de plataformas{' '}
                <strong className="font-semibold text-white">GovTech</strong> para a rede
                estadual de ensino (SEDUC-PA), aplicações comerciais em tempo real e painéis
                analíticos voltados à tomada de decisão.
              </p>
            </div>

            <blockquote className="mt-6 rounded-xl border border-slate-800 bg-[#111827] p-4 text-sm italic text-slate-300">
              “Excelência em engenharia não é sobre escrever mais código — é sobre resolver os
              problemas certos, da forma certa, no momento certo.”
            </blockquote>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {STACK_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="rounded-2xl border border-slate-800 bg-[#111827] p-5 transition-colors hover:border-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{area.title}</h3>
                      <p className="text-xs text-slate-400">{area.description}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {area.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-700/60 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
