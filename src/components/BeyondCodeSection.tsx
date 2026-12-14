import { useEffect, useState } from 'react';
import { ArrowUpRight, Music2 } from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import unamaLogo from '../assets/institutions/unama.jpg';
import { useGithubStats } from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { useBelemClock } from '../hooks/useBelemClock';
import { formatExperienceDuration, UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';
import { calculateAge } from '../utils/dateUtils';

interface SpotifyTrackState {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumImageUrl?: string;
  songUrl?: string;
}

const SPOTIFY_ENDPOINT =
  (import.meta.env.VITE_SPOTIFY_API_URL as string | undefined)?.trim() || '/api/spotify';

const HEATMAP_CELL_COLORS: Record<number, string> = {
  0: 'bg-[var(--bg-surface-container)]',
  1: 'bg-[var(--teal-tint)] opacity-60',
  2: 'bg-[var(--teal-tint)]',
  3: 'bg-[var(--accent-primary)] opacity-75',
  4: 'bg-[var(--accent-primary)]',
};

export function BeyondCodeSection() {
  const { lang } = useLanguage();
  const { stats, isLive } = useGithubStats();
  const belemClock = useBelemClock();

  const copy = UI_COPY[lang].beyondCode;
  const aboutCopy = UI_COPY[lang].about;
  const milestones = UI_COPY[lang].milestones;

  const [spotify, setSpotify] = useState<SpotifyTrackState | null>(null);

  useEffect(() => {
    let active = true;
    let currentController: AbortController | null = null;

    const loadSpotify = () => {
      currentController?.abort();
      const controller = new AbortController();
      currentController = controller;

      fetch(SPOTIFY_ENDPOINT, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          if (typeof data.title === 'string' && data.title.trim()) {
            setSpotify({
              isPlaying: Boolean(data.isPlaying),
              title: data.title.trim(),
              artist: typeof data.artist === 'string' && data.artist.trim() ? data.artist.trim() : 'Spotify',
              albumImageUrl:
                typeof data.albumImageUrl === 'string' && data.albumImageUrl.trim()
                  ? data.albumImageUrl.trim()
                  : undefined,
              songUrl:
                typeof data.songUrl === 'string' && data.songUrl.trim()
                  ? data.songUrl.trim()
                  : undefined,
            });
          }
        })
        .catch(() => {
          // Endpoint opcional não configurado ou indisponível: mantém fallback elegante.
        });
    };

    loadSpotify();
    const intervalId = window.setInterval(loadSpotify, 30_000);

    return () => {
      active = false;
      currentController?.abort();
      window.clearInterval(intervalId);
    };
  }, []);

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

  // Últimos 24 dias reais da matriz semanal do GitHub para compor a grade compacta
  const recentDays = stats.calendarWeeks.flat().slice(-24);
  const topLanguages = stats.languages.slice(0, 4);

  return (
    <section
      id="sobre"
      className="relative z-10 scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
            {copy.eyebrow}
          </span>
          <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
            {copy.heading}
          </h2>
        </div>

        {/* Bloco superior: Coluna Editorial Aberta (7 cols) + Telemetria Ao Vivo (5 cols) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Esquerda: Texto pessoal aberto + Experiência SEDUC-PA + Formação UNAMA */}
          <div className="flex flex-col gap-8 lg:col-span-7">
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

            {/* Experiência (SEDUC-PA) + Formação (UNAMA) com divisórias hairline 1px */}
            <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white p-1.5">
                    <img
                      src={seducLogo}
                      alt="SEDUC-PA"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {aboutCopy.experience.role}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent-primary)]">
                      {`${aboutCopy.experience.periodLabel} · `}
                      <span className="whitespace-nowrap">{internshipDuration}</span>
                    </p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  {aboutCopy.experience.organization}
                </p>
                <ul className="space-y-1.5 border-l-2 border-l-[var(--border-hairline)] pl-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {aboutCopy.experience.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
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
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {aboutCopy.education.institution}
                    </h3>
                    <p className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                      {aboutCopy.education.period}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  {aboutCopy.education.courseLine}
                </p>
                <p className="font-mono text-xs text-[var(--ink-secondary)]">
                  {aboutCopy.education.degreeType}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {aboutCopy.education.focus.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-[2px] border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Direita: Telemetria Ao Vivo (Spotify + GitHub real + Horário de Belém) */}
          <div
            id="metricas"
            className="scroll-mt-24 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-5"
          >
            {/* Faixa Spotify */}
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex min-w-0 items-center gap-3.5">
                {spotify?.albumImageUrl ? (
                  <img
                    src={spotify.albumImageUrl}
                    alt={spotify.title}
                    className="h-12 w-12 shrink-0 rounded-[2px] border border-[var(--border-hairline)] object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                    <Music2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                )}

                <div className="flex min-w-0 flex-col">
                  <div className="flex items-center gap-1.5">
                    {spotify?.isPlaying ? (
                      <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
                        <span className="eq-bar-1 h-3 w-0.5 bg-[var(--accent-primary)]" />
                        <span className="eq-bar-2 h-3 w-0.5 bg-[var(--accent-primary)]" />
                        <span className="eq-bar-3 h-3 w-0.5 bg-[var(--accent-primary)]" />
                      </span>
                    ) : (
                      <span className="inline-flex h-3 items-end gap-0.5 opacity-60" aria-hidden="true">
                        <span className="h-1.5 w-0.5 bg-[var(--ink-muted)]" />
                        <span className="h-2.5 w-0.5 bg-[var(--ink-muted)]" />
                        <span className="h-2 w-0.5 bg-[var(--ink-muted)]" />
                      </span>
                    )}
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        spotify?.isPlaying ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {spotify
                        ? spotify.isPlaying
                          ? copy.spotify.liveStatus
                          : copy.spotify.recentlyPlayedStatus
                        : copy.spotify.fallbackStatus}
                    </span>
                  </div>

                  {spotify?.songUrl ? (
                    <a
                      href={spotify.songUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-w-0 flex-col transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span className="inline-flex items-center gap-1 truncate font-display text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                        <span className="truncate">{spotify.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                      <span className="truncate text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-primary)]">
                        {spotify.artist}
                      </span>
                    </a>
                  ) : (
                    <>
                      <span className="truncate font-display text-sm font-bold text-[var(--ink-primary)]">
                        {spotify?.title ?? copy.spotify.fallbackTrack}
                      </span>
                      <span className="truncate text-xs text-[var(--ink-secondary)]">
                        {spotify?.artist ?? copy.spotify.fallbackArtist}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
                {spotify
                  ? spotify.isPlaying
                    ? copy.spotify.liveTag
                    : copy.spotify.recentlyPlayedTag
                  : copy.spotify.endpointTag}
              </span>
            </div>

            {/* Faixa GitHub real (@jpsc17) */}
            <div id="github" className="scroll-mt-24 flex flex-col gap-4 py-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {copy.github.heading}
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums hover:underline underline-offset-4"
                >
                  <span>{`@${stats.username} · ${stats.summary.totalCommits}+ ${copy.github.commitsUnit}`}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* 24 dias reais em tons de Teal */}
              <div
                className="grid grid-cols-12 gap-1.5"
                aria-label={`${copy.github.heading}: ${stats.summary.totalContributions}`}
              >
                {recentDays.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count}`}
                    className={`h-4 rounded-[2px] ${
                      HEATMAP_CELL_COLORS[day.level] ?? HEATMAP_CELL_COLORS[0]
                    }`}
                  />
                ))}
              </div>

              {/* Métricas resumo + barra real de linguagens */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                <span>{`${stats.summary.totalRepos} ${copy.github.reposLabel}`}</span>
                <span>{`${stats.summary.bestStreak} ${copy.github.daysUnit} (${copy.github.streakLabel})`}</span>
                {isLive && (
                  <span className="text-[var(--accent-primary)]">
                    {lang === 'en' ? 'Live sync' : 'Sync ao vivo'}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex h-2 w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface-container)]">
                  {stats.languages.map((l) => (
                    <div
                      key={l.name}
                      title={`${l.name}: ${l.percentage.toFixed(1)}%`}
                      style={{ width: `${l.percentage}%`, backgroundColor: l.color }}
                      className="h-full"
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                  {topLanguages.map((l) => (
                    <div key={l.name} className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-1.5">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: l.color }}
                        />
                        <span className="truncate text-[var(--ink-primary)]">{l.name}</span>
                      </span>
                      <span className="tabular-nums">{`${l.percentage.toFixed(1)}%`}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Horário de Belém */}
            <div className="flex items-center justify-between py-3 font-mono text-xs">
              <span className="text-[var(--ink-secondary)]">{copy.belemLabel}</span>
              <span className="font-medium text-[var(--ink-primary)] tabular-nums">
                {belemClock}
              </span>
            </div>
          </div>
        </div>

        {/* Base: Faixa editorial dos 3 marcos com datas e fotos reais */}
        <div id="marcos" className="scroll-mt-24 flex flex-col gap-6 pt-2">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {milestones.items.map((item) => {
              const isSeducLogo = item.id === 'apresentacao-sgep';
              const badge = copy.milestoneBadges[item.id] ?? item.date;

              return (
                <article key={item.id} className="flex flex-col gap-3">
                  {isSeducLogo ? (
                    <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-white p-6">
                      <img
                        src={seducLogo}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full max-h-24 w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)]">
                      <img
                        src={resolvePublicAsset(item.image)}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="flex flex-col items-start gap-1">
                    <span className="rounded-[2px] bg-[var(--amber-tint)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--on-amber-tint)]">
                      {badge}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
