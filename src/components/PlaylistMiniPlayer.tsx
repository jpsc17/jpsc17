import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ListMusic,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PLAYLIST_TRACKS } from '../data/playlist';
import { UI_COPY } from '../i18n/translations';

export function PlaylistMiniPlayer() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].beyondCode.playlist;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const track = PLAYLIST_TRACKS[currentIndex];
  const ytMusicUrl = `https://music.youtube.com/watch?v=${track.youtubeId}`;
  const thumbUrl = `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`;

  const selectTrack = (index: number, autoStart = true) => {
    setCurrentIndex(index);
    setThumbError(false);
    if (autoStart) {
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    selectTrack(prevIdx, isPlaying);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % PLAYLIST_TRACKS.length;
    selectTrack(nextIdx, isPlaying);
  };

  return (
    <div className="relative py-2">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3.5">
          {/* Capa da faixa (YouTube thumbnail com fallback para ícone) */}
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {!thumbError ? (
              <img
                src={thumbUrl}
                alt={`${track.title} — ${track.artist}`}
                loading="lazy"
                decoding="async"
                onError={() => setThumbError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[var(--accent-primary)]">
                <Music2 className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-1.5">
              {isPlaying && !prefersReduced ? (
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
                  isPlaying ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-secondary)]'
                }`}
              >
                {isPlaying ? copy.playingStatus : copy.pausedStatus}
              </span>

              {track.tag && (
                <span className="rounded-[2px] border border-[var(--border-hairline)] px-1.5 py-[1px] font-mono text-[10px] text-[var(--ink-muted)]">
                  {track.tag}
                </span>
              )}
            </div>

            <a
              href={ytMusicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-0.5 inline-flex min-w-0 flex-col transition-colors hover:text-[var(--accent-primary)]"
            >
              <span className="inline-flex items-center gap-1 truncate font-display text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                <span className="truncate">{track.title}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="truncate text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-primary)]">
                {track.artist}
              </span>
            </a>
          </div>
        </div>

        {/* Controles compactos (largura total e fácil acesso no mobile 375px) */}
        <div className="flex w-full shrink-0 items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 sm:w-auto sm:justify-end sm:border-t-0 sm:pt-0">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={copy.prevLabel}
              title={copy.prevLabel}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer sm:h-7 sm:w-7"
            >
              <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? copy.pauseLabel : copy.playLabel}
              title={isPlaying ? copy.pauseLabel : copy.playLabel}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-[var(--accent-primary)] text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 cursor-pointer sm:h-7 sm:w-7"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={copy.nextLabel}
              title={copy.nextLabel}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer sm:h-7 sm:w-7"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowQueue((prev) => !prev)}
            aria-expanded={showQueue}
            aria-label={copy.queueToggleLabel}
            title={copy.queueToggleLabel}
            className={`inline-flex h-8 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] transition-colors cursor-pointer sm:h-7 sm:px-2 ${
              showQueue
                ? 'border-[var(--accent-primary)] bg-[var(--teal-tint)] text-[var(--on-teal-tint)]'
                : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <ListMusic className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{`${currentIndex + 1}/${PLAYLIST_TRACKS.length}`}</span>
          </button>
        </div>
      </div>

      {/* Iframe YouTube sob demanda ao reproduzir (100% client-side, zero API key) */}
      {isPlaying && (
        <iframe
          key={track.youtubeId}
          src={`https://www.youtube.com/embed/${track.youtubeId}?autoplay=1&rel=0`}
          title={`${track.title} — ${track.artist}`}
          allow="autoplay; encrypted-media"
          className="pointer-events-none absolute h-px w-px opacity-0"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}

      {/* Fila interativa das 13 faixas */}
      {showQueue && (
        <div className="mt-3 max-h-52 overflow-y-auto border-t border-[var(--border-hairline)] pt-2">
          <div className="divide-y divide-[var(--border-hairline)]">
            {PLAYLIST_TRACKS.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTrack(idx, true)}
                  className={`flex w-full items-center justify-between gap-2 px-2 py-1.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]/60 hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="w-5 shrink-0 font-mono text-[10px] tabular-nums opacity-70">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="truncate text-xs font-medium">{item.title}</span>
                    <span className="hidden truncate text-[11px] opacity-70 sm:inline">
                      · {item.artist}
                    </span>
                  </div>
                  {item.tag && (
                    <span className="shrink-0 font-mono text-[10px] opacity-75">
                      {item.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
