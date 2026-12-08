import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Database,
  Flame,
  FolderGit2,
  GitCommitHorizontal,
  Layout,
  Network,
  Server,
} from 'lucide-react';
import {
  useGithubStats,
  type CalendarDay,
  type GithubStatsData,
} from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import { formatDatePtBr } from '../utils/dateUtils';
import { TechIcon } from './TechIcon';

const SKILL_AREAS = [
  {
    title: 'Back-end & APIs',
    description: 'Construção de APIs REST, regras de negócio, autenticação e persistência.',
    icon: Server,
    items: [
      'Node.js',
      'Express.js',
      'SQLite',
      'Python',
      'FastAPI',
      'Flask',
      'Rust (Axum)',
      'NestJS',
      'JWT & NextAuth',
    ],
  },
  {
    title: 'Dados, SQL & Automação',
    description: 'Extração, limpeza, auditoria de bases e painéis orientados a decisão.',
    icon: Database,
    items: [
      'SQL',
      'PostgreSQL',
      'PLpgSQL',
      'Pandas',
      'Drizzle ORM',
      'SQLAlchemy',
      'Chart.js',
      'Power BI',
      'n8n',
      'Automação ETL',
    ],
  },
  {
    title: 'Front-end & UI',
    description: 'Interfaces responsivas, acessíveis e componentizadas.',
    icon: Layout,
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'TanStack Start',
      'Tailwind CSS',
      'Vite',
      'Radix UI',
      'HTML5 & CSS3',
    ],
  },
  {
    title: 'Redes, Infra & Entrega',
    description: 'Fundamentos de redes, segurança operacional e deploy em nuvem.',
    icon: Network,
    items: [
      'Redes de Computadores',
      'Endereçamento IP',
      'Segurança de Redes',
      'Docker',
      'Git & GitHub',
      'Vercel',
      'GitHub Pages',
    ],
  },
];

const HEATMAP_COLORS: Record<number, string> = {
  0: 'bg-slate-900/90 border-slate-800/80',
  1: 'bg-emerald-950/90 border-emerald-800/60',
  2: 'bg-emerald-700/75 border-emerald-600/60',
  3: 'bg-emerald-500/85 border-emerald-400/70',
  4: 'bg-[#00E599] border-[#6EE7B7]',
};

const SKILL_LABEL_EN: Record<string, string> = {
  'Automação ETL': 'ETL Automation',
  'Redes de Computadores': 'Computer Networks',
  'Endereçamento IP': 'IP Addressing',
  'Segurança de Redes': 'Network Security',
};

export function GithubMetricsSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].metrics;

  const { stats, isLive } = useGithubStats();
  const [hoveredMonth, setHoveredMonth] = useState<GithubStatsData['monthly'][number] | null>(
    null
  );
  const [hoveredDay, setHoveredDay] = useState<CalendarDay | null>(null);

  const firstYear = stats.yearly[0]?.year ?? 2024;
  const latestYearData = stats.yearly[stats.yearly.length - 1];
  const latestYear = latestYearData?.year ?? new Date().getFullYear();
  const latestYearCommits = latestYearData?.commits ?? stats.summary.yearCommits;

  const maxMonthlyCount = Math.max(...stats.monthly.map((m) => m.count), 1);
  const maxYearlyContribs = Math.max(...stats.yearly.map((y) => y.contributions), 1);

  const kpis = [
    {
      label: copy.kpis.commitsLabel,
      value: stats.summary.totalCommits.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR'),
      detail: `${latestYearCommits} ${copy.kpis.commitsDetailSuffix} ${latestYear}`,
      icon: GitCommitHorizontal,
    },
    {
      label: copy.kpis.reposLabel,
      value: stats.summary.totalRepos.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR'),
      detail: `${stats.summary.publicRepos} ${copy.kpis.reposPublic} · ${stats.summary.privateRepos} ${copy.kpis.reposPrivate}`,
      icon: FolderGit2,
    },
    {
      label: copy.kpis.contribsLabel,
      value: stats.summary.totalContributions.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR'),
      detail: `${stats.summary.yearContributions} ${copy.kpis.contribsDetail}`,
      icon: BarChart3,
    },
    {
      label: copy.kpis.streakLabel,
      value: `${stats.summary.bestStreak} ${copy.kpis.streakUnit}`,
      detail: `${copy.kpis.streakPeakPrefix} ${stats.summary.peakDay.count} ${copy.kpis.streakPeakIn} ${formatDatePtBr(stats.summary.peakDay.date)}`,
      icon: Flame,
    },
  ];

  return (
    <section
      id="metricas"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 bg-[#070B16]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Habilidades */}
        <div id="habilidades" className="scroll-mt-24">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {copy.skillsHeading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_AREAS.map((area, index) => {
              const Icon = area.icon;
              const areaCopy = copy.skillAreas[index];
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group rounded-2xl border border-slate-800/90 bg-[#0D1425]/85 p-5 transition-colors duration-200 hover:border-[#00E599]/35"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-white">
                      {areaCopy?.title ?? area.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {areaCopy?.description ?? area.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {area.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/60 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                      >
                        <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                        <span>{lang === 'en' ? (SKILL_LABEL_EN[item] ?? item) : item}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* GitHub */}
        <div id="github" className="mt-16 scroll-mt-24 border-t border-slate-800/70 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {copy.githubHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {`${copy.consolidatedPrefix} @${stats.username} (${firstYear}–${latestYear}) · ${copy.updatedAt} ${formatDatePtBr(stats.generatedAt)}${isLive ? ` · ${copy.syncedLive}` : ''}`}
              </p>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-[#0D1425] px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#00E599]/45 hover:text-[#00E599] sm:self-auto"
            >
              <Activity className="h-4 w-4 text-[#00E599]" />
              <span>{`${copy.viewProfile} @${stats.username}`}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

        {/* 4 KPI Cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-5 transition-colors hover:border-[#00E599]/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    {kpi.label}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {kpi.value}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">{kpi.detail}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bento Charts */}
        <div className="mt-6 grid grid-flow-dense grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Monthly Contributions Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {copy.monthlyTitle}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {`${stats.summary.activeDays12m} ${copy.activeDaysSuffix}`}
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-[#00E599]">
                {hoveredMonth
                  ? `${hoveredMonth.label}/${hoveredMonth.year}: ${hoveredMonth.count}`
                  : `${copy.total12m}: ${stats.summary.yearContributions}`}
              </div>
            </div>

            <div className="mt-8 flex h-52 items-end gap-2 sm:gap-3">
              {stats.monthly.map((m, idx) => {
                const heightPct = m.count > 0 ? Math.max(8, (m.count / maxMonthlyCount) * 100) : 3;
                const isHovered = hoveredMonth?.ym === m.ym;

                return (
                  <div
                    key={m.ym}
                    onMouseEnter={() => setHoveredMonth(m)}
                    onMouseLeave={() => setHoveredMonth(null)}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span
                      className={`font-mono text-[10px] transition-opacity ${
                        isHovered || m.count >= 60
                          ? 'text-[#00E599] opacity-100'
                          : 'text-slate-500 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {m.count}
                    </span>
                    <div className="relative flex h-36 w-full items-end overflow-hidden rounded-t-lg bg-slate-900/70">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${heightPct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.6,
                          delay: idx * 0.035,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`w-full rounded-t-lg transition-colors duration-200 ${
                          m.count === 0
                            ? 'bg-slate-800/70'
                            : isHovered
                              ? 'bg-[#00E599]'
                              : 'bg-gradient-to-t from-[#00E599]/40 via-[#00E599]/75 to-[#22D3EE]'
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      {m.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Languages + Yearly Progression */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {copy.languagesTitle}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                {copy.languagesSubtitle}
              </p>

              {/* Segmented Horizontal Bar */}
              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full border border-slate-800 bg-[#060A14]">
                {stats.languages.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.percentage}%`}
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: lang.color,
                    }}
                    className="h-full transition-opacity hover:opacity-85"
                  />
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {stats.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex min-w-0 items-center gap-2 text-slate-200">
                      <TechIcon name={lang.name} className="h-3.5 w-3.5 shrink-0" />
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="truncate font-medium">{lang.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-400">
                      {`${lang.percentage.toFixed(1)}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <h4 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {`${copy.yearlyTitle} (${firstYear} – ${latestYear})`}
              </h4>
              <div className="mt-3 space-y-2.5">
                {stats.yearly.map((y) => {
                  const pct = Math.max(4, (y.contributions / maxYearlyContribs) * 100);
                  return (
                    <div key={y.year} className="flex items-center gap-3">
                      <span className="w-10 font-mono text-xs font-semibold text-slate-300">
                        {y.year}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-900">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#00E599] to-[#22D3EE]"
                        />
                      </div>
                      <span className="w-24 text-right font-mono text-[11px] text-slate-400">
                        {y.commits} commits
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* 53-Week Contribution Calendar Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {copy.calendarTitle}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {hoveredDay
                    ? `${formatDatePtBr(hoveredDay.date)} · ${hoveredDay.count} ${
                        hoveredDay.count === 1 ? copy.contribSingular : copy.contribPlural
                      }`
                    : copy.calendarHint}
                </p>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <span>{copy.less}</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-3 w-3 rounded-[3px] border ${HEATMAP_COLORS[lvl]}`}
                  />
                ))}
                <span>{copy.more}</span>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto pb-2">
              <div className="inline-flex min-w-max gap-1">
                {stats.calendarWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={`${formatDatePtBr(day.date)}: ${day.count} ${copy.contribPlural}`}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`h-3 w-3 rounded-[3px] border transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[#00E599] ${
                          HEATMAP_COLORS[day.level] ?? HEATMAP_COLORS[0]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </div>
    </section>
  );
}
