import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowUpRight } from 'lucide-react';
import {
  useGithubStats,
  type CalendarDay,
  type GithubStatsData,
} from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../i18n/translations';
import { formatDatePtBr } from '../utils/dateUtils';
import { DitheringEarthBackdrop } from './DitheringEarthBackdrop';
import { KineticSectionTitle } from './KineticSectionTitle';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcon';

const HEATMAP_LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-[var(--bg-surface-container)] border-[var(--border-hairline)]',
  1: 'bg-[#CCFBF1] border-[#99F6E4] dark:bg-[#113A35] dark:border-[#194E48]',
  2: 'bg-[#5EEAD4] border-[#2DD4BF] dark:bg-[#135D54] dark:border-[#19786D]',
  3: 'bg-[#14B8A6] border-[#0D9488] dark:bg-[#149685] dark:border-[#2DD4BF]/60',
  4: 'bg-[#0F766E] border-[#115E59] dark:bg-[#2DD4BF] dark:border-[#5EEAD4]',
};

export function GithubEditorialSection() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].metrics;
  const { stats, isLive } = useGithubStats();

  const [hoveredMonth, setHoveredMonth] = useState<GithubStatsData['monthly'][number] | null>(
    null,
  );
  const [hoveredDay, setHoveredDay] = useState<CalendarDay | null>(null);

  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  const formatDisplayDate = (isoDate: string) =>
    lang === 'en' ? isoDate : formatDatePtBr(isoDate);

  const firstYear = stats.yearly[0]?.year ?? 2024;
  const latestYearData = stats.yearly[stats.yearly.length - 1];
  const latestYear = latestYearData?.year ?? new Date().getFullYear();
  const latestYearCommits = latestYearData?.commits ?? stats.summary.yearCommits;

  const maxMonthlyCount = Math.max(...stats.monthly.map((m) => m.count), 1);
  const maxYearlyContribs = Math.max(...stats.yearly.map((y) => y.contributions), 1);

  const kpis = [
    {
      label: copy.kpis.commitsLabel,
      value: stats.summary.totalCommits.toLocaleString(locale),
      detail: `${latestYearCommits} ${copy.kpis.commitsDetailSuffix} ${latestYear}`,
      highlight: true,
    },
    {
      label: copy.kpis.reposLabel,
      value: stats.summary.totalRepos.toLocaleString(locale),
      detail: `${stats.summary.publicRepos} ${copy.kpis.reposPublic} · ${stats.summary.privateRepos} ${copy.kpis.reposPrivate}`,
      highlight: false,
    },
    {
      label: copy.kpis.contribsLabel,
      value: stats.summary.totalContributions.toLocaleString(locale),
      detail: `${stats.summary.yearContributions} ${copy.kpis.contribsDetail}`,
      highlight: true,
    },
    {
      label: copy.kpis.streakLabel,
      value: `${stats.summary.bestStreak} ${copy.kpis.streakUnit}`,
      detail: `${copy.kpis.streakPeakPrefix} ${stats.summary.peakDay.count} ${copy.kpis.streakPeakIn} ${formatDisplayDate(stats.summary.peakDay.date)}`,
      highlight: false,
    },
  ];

  return (
    <div
      id="github"
      className="relative scroll-mt-24 overflow-x-clip border-t border-[var(--border-hairline)] pt-12"
    >
      <DitheringEarthBackdrop />
      <KineticSectionTitle text="GITHUB" direction={1} />

      <div className="relative z-10 flex flex-col gap-8">
        {/* Cabeçalho Editorial da Telemetria */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
              {`// ${copy.githubHeading.toUpperCase()} TELEMETRY · @${stats.username}`}
            </span>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[30px]">
              {copy.githubHeading}
            </h3>
            <p className="font-mono text-xs text-[var(--ink-secondary)]">
              {`${copy.consolidatedPrefix} @${stats.username} (${firstYear}–${latestYear}) · ${copy.updatedAt} ${formatDisplayDate(stats.generatedAt)}`}
              {isLive && (
                <span className="ml-2 inline-flex items-center gap-1.5 text-[var(--accent-primary)]">
                  <span>·</span>
                  <Activity className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.syncedLive}</span>
                </span>
              )}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <span>{`${copy.viewProfile} @${stats.username}`}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* 4 KPIs principais com divisórias 1px e ScrollReveal escalonado */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {kpis.map((kpi, idx) => (
            <ScrollReveal
              key={kpi.label}
              delay={idx * 0.07}
              y={24}
              className={`flex flex-col gap-1 px-5 py-5 ${
                idx >= 2 ? 'sm:border-t sm:border-[var(--border-hairline)] lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border-hairline)] lg:border-l-0' : ''}`}
            >
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
                {kpi.label}
              </span>
              <span
                className={`font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] tabular-nums ${
                  kpi.highlight ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-primary)]'
                }`}
              >
                {kpi.value}
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                {kpi.detail}
              </span>
            </ScrollReveal>
          ))}
        </div>

        {/* Grade Editorial: Gráfico Mensal (7 cols) + Linguagens & Evolução Anual (5 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contribuições por Mês (12 meses) */}
          <ScrollReveal
            delay={0.06}
            className="flex flex-col justify-between gap-6 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {copy.monthlyTitle}
                </h4>
                <p className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                  {`${stats.summary.activeDays12m} ${copy.activeDaysSuffix}`}
                </p>
              </div>
              <span className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                {hoveredMonth
                  ? `${hoveredMonth.label}/${hoveredMonth.year}: ${hoveredMonth.count}`
                  : `${copy.total12m}: ${stats.summary.yearContributions}`}
              </span>
            </div>

            <div className="flex h-48 items-end gap-1.5 sm:gap-2.5">
              {stats.monthly.map((m, idx) => {
                const heightPct = m.count > 0 ? Math.max(8, (m.count / maxMonthlyCount) * 100) : 4;
                const isHovered = hoveredMonth?.ym === m.ym;

                return (
                  <div
                    key={m.ym}
                    onMouseEnter={() => setHoveredMonth(m)}
                    onMouseLeave={() => setHoveredMonth(null)}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span
                      className={`font-mono text-[10px] tabular-nums transition-opacity ${
                        isHovered || m.count >= 60
                          ? 'text-[var(--accent-primary)] opacity-100'
                          : 'text-[var(--ink-muted)] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {m.count}
                    </span>
                    <div className="relative flex h-32 w-full items-end overflow-hidden rounded-[2px] bg-[var(--bg-surface-container)]">
                      <motion.div
                        initial={prefersReduced ? { height: `${heightPct}%` } : { height: 0 }}
                        whileInView={{ height: `${heightPct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.55,
                          delay: prefersReduced ? 0 : idx * 0.03,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`w-full rounded-[2px] transition-colors duration-150 ${
                          m.count === 0
                            ? 'bg-[var(--border-hairline)]'
                            : isHovered
                              ? 'bg-[var(--accent-primary)]'
                              : 'bg-[var(--accent-primary)]/75 group-hover:bg-[var(--accent-primary)]'
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-[var(--ink-secondary)]">
                      {m.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Linguagens + Evolução Anual (2024–2026) */}
          <ScrollReveal
            delay={0.13}
            className="flex flex-col justify-between gap-6 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                {copy.languagesTitle}
              </h4>
              <p className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)]">
                {copy.languagesSubtitle}
              </p>

              <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)]">
                {stats.languages.map((item) => (
                  <div
                    key={item.name}
                    title={`${item.name}: ${item.percentage.toFixed(1)}%`}
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                    className="h-full transition-opacity hover:opacity-85"
                  />
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {stats.languages.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[var(--ink-primary)]">
                      <TechIcon name={item.name} className="h-3.5 w-3.5 shrink-0" />
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate font-medium">{item.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
                      {`${item.percentage.toFixed(1)}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <h5 className="font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--ink-muted)] uppercase">
                {`${copy.yearlyTitle} (${firstYear} – ${latestYear})`}
              </h5>
              <div className="mt-3 space-y-2.5">
                {stats.yearly.map((y) => {
                  const pct = Math.max(5, (y.contributions / maxYearlyContribs) * 100);
                  return (
                    <div key={y.year} className="flex items-center gap-3">
                      <span className="w-10 font-mono text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                        {y.year}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-[2px] bg-[var(--bg-surface-container)]">
                        <motion.div
                          initial={prefersReduced ? { width: `${pct}%` } : { width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: prefersReduced ? 0 : 0.65,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-[2px] bg-[var(--accent-primary)]"
                        />
                      </div>
                      <span className="w-24 text-right font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
                        {`${y.commits} commits`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Calendário Interativo de 53 Semanas */}
        <ScrollReveal
          delay={0.08}
          className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                {copy.calendarTitle}
              </h4>
              <p className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                {hoveredDay
                  ? `${formatDisplayDate(hoveredDay.date)} · ${hoveredDay.count} ${
                      hoveredDay.count === 1 ? copy.contribSingular : copy.contribPlural
                    }`
                  : copy.calendarHint}
              </p>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              <span>{copy.less}</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className={`h-3 w-3 rounded-[2px] border ${HEATMAP_LEVEL_CLASSES[lvl]}`}
                />
              ))}
              <span>{copy.more}</span>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto pb-1">
            <div className="inline-flex min-w-max gap-1">
              {stats.calendarWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      aria-label={`${formatDisplayDate(day.date)}: ${day.count} ${copy.contribPlural}`}
                      onMouseEnter={() => setHoveredDay(day)}
                      onFocus={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`h-3 w-3 rounded-[2px] border transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] ${
                        HEATMAP_LEVEL_CLASSES[day.level] ?? HEATMAP_LEVEL_CLASSES[0]
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
