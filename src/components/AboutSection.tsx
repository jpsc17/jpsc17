import type { ReactNode } from 'react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import unamaLogo from '../assets/institutions/unama.jpg';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { useBelemClock } from '../hooks/useBelemClock';
import { formatExperienceDuration, UI_COPY } from '../i18n/translations';
import { calculateAge } from '../utils/dateUtils';
import { PlaylistMiniPlayer } from './PlaylistMiniPlayer';

const HIGHLIGHT_TERMS_REGEX =
  /(Resultados e Bonificação Escolar|972 escolas|Gestão de Designações|Precatório do FUNDEF|School Results & Bonus|972 schools|Staff Assignment Management|FUNDEF court-ordered settlement \(Precatório\))/g;

function renderHighlightedBullet(text: string): ReactNode {
  const parts = text.split(HIGHLIGHT_TERMS_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-[var(--ink-primary)]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function AboutSection() {
  const { lang } = useLanguage();
  const belemClock = useBelemClock();

  const copy = UI_COPY[lang].beyondCode;
  const aboutCopy = UI_COPY[lang].about;

  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );
  const internshipDuration = formatExperienceDuration(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
    lang,
  );

  return (
    <section
      id="sobre"
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
              {lang === 'en' ? '// ABOUT ME' : '// SOBRE MIM'}
            </span>
            <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
              {aboutCopy.heading}
            </h2>
          </div>

          {/* Relógio ao vivo Belém UTC-3 */}
          <div className="inline-flex w-fit items-center gap-2.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs">
            <span className="text-[var(--ink-secondary)]">{copy.belemLabel}</span>
            <span className="font-semibold text-[var(--accent-primary)] tabular-nums">
              {belemClock}
            </span>
          </div>
        </div>

        {/* Grid principal: Bio + Experiência/Formação à esquerda (7 cols) | Playlist + Disponibilidade à direita (5 cols) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Esquerda: Texto pessoal + Experiência SEDUC-PA + Formação UNAMA */}
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-7">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                {`${copy.locationTag} · ${age} ${lang === 'en' ? 'yrs' : 'anos'}`}
              </span>
              <p className="max-w-prose text-[17px] leading-[1.6] text-[var(--ink-primary)] text-pretty">
                {`${aboutCopy.bioParagraph1Prefix} ${age} ${aboutCopy.bioParagraph1Suffix}`}
              </p>
              <p className="max-w-prose text-[15px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
                {copy.personalBioLead} {copy.personalBioBody}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs text-[var(--ink-secondary)]">
                {copy.personalPills.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Cards Experiência (SEDUC-PA) + Formação (UNAMA) */}
            <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-6 md:grid-cols-2">
              {/* Card SEDUC-PA */}
              <div className="flex h-full min-w-0 flex-col justify-between gap-4 rounded-[2px] border border-teal-700/20 bg-[var(--bg-surface)] p-5 dark:border-teal-400/15 dark:bg-white/[0.03]">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white/95 p-1.5 dark:bg-[#E6F0EC]/95">
                      <img
                        src={seducLogo}
                        alt="SEDUC-PA"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {aboutCopy.experience.role}
                      </h3>
                      <p className="font-mono text-xs text-[var(--accent-primary)]">
                        {`${aboutCopy.experience.periodLabel} · `}
                        <span className="whitespace-nowrap">{internshipDuration}</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-[13.5px] leading-snug font-semibold text-[var(--ink-primary)]">
                    {aboutCopy.experience.organization}
                  </p>

                  <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {aboutCopy.experience.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)] dark:bg-[#2DD4BF]"
                        />
                        <span>{renderHighlightedBullet(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-3">
                  <a
                    href="#projetos"
                    className="inline-flex items-center font-mono text-xs font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                  >
                    {aboutCopy.experience.viewProjectsCta}
                  </a>
                </div>
              </div>

              {/* Card UNAMA */}
              <div className="flex h-full min-w-0 flex-col justify-between gap-4 rounded-[2px] border border-teal-700/20 bg-[var(--bg-surface)] p-5 dark:border-teal-400/15 dark:bg-white/[0.03]">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                      <img
                        src={unamaLogo}
                        alt={aboutCopy.education.institution}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {aboutCopy.education.institution}
                      </h3>
                      <p className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                        {aboutCopy.education.period}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <p className="text-[13.5px] leading-snug font-semibold text-[var(--ink-primary)]">
                      {aboutCopy.education.courseLine}
                    </p>
                    <p className="font-mono text-xs text-[var(--ink-secondary)]">
                      {aboutCopy.education.degreeType}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {aboutCopy.education.focus.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-[2px] border border-teal-700/20 bg-[var(--bg-surface-low)] px-2.5 py-1 font-mono text-xs leading-snug text-[var(--ink-primary)] dark:border-teal-400/20 dark:bg-white/[0.04]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direita: Playlist YT Music + Mini-card de Disponibilidade */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[2px] border border-[var(--accent-primary)]/35 bg-[var(--bg-surface)] p-4 sm:p-5">
              <div className="mb-2 flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5 font-mono text-[11px]">
                <span className="font-semibold tracking-[0.04em] text-[var(--accent-primary)]">
                  {lang === 'en' ? '// CODING SOUNDTRACK' : '// TRILHA DE CÓDIGO'}
                </span>
                <span className="text-[var(--ink-muted)]">YouTube Music</span>
              </div>
              <PlaylistMiniPlayer />
            </div>

            {/* Mini-card compacto de status/disponibilidade */}
            <div className="flex flex-col gap-3 rounded-[2px] border border-teal-700/20 bg-[var(--bg-surface)] p-4 sm:p-5 dark:border-teal-400/15 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.04em] text-[var(--accent-primary)]">
                  {aboutCopy.availability.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-primary)] dark:bg-[#2DD4BF]"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {aboutCopy.availability.statusMain}
                </span>
                <span className="font-mono text-xs text-[var(--ink-secondary)]">
                  {aboutCopy.availability.statusSub}
                </span>
              </div>

              <div className="flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {aboutCopy.availability.focusLabel}
                  </span>
                  <span className="font-medium text-[var(--ink-primary)]">
                    {aboutCopy.availability.focusValue}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {aboutCopy.availability.stackLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                    {aboutCopy.availability.stackValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
