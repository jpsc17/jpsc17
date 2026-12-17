import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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

const EQ_BARS = [
  { id: 0, keyframes: [0.3, 0.95, 0.45, 0.85, 0.3], duration: 0.78, delay: 0 },
  { id: 1, keyframes: [0.55, 0.3, 1, 0.4, 0.55], duration: 0.64, delay: 0.12 },
  { id: 2, keyframes: [0.4, 0.88, 0.28, 0.96, 0.4], duration: 0.86, delay: 0.24 },
  { id: 3, keyframes: [0.7, 0.35, 0.82, 0.25, 0.7], duration: 0.72, delay: 0.08 },
];

export function PlaylistMiniPlayer() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].beyondCode.playlist;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [thumbError, setThumbError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const track = PLAYLIST_TRACKS[currentIndex];
  const ytMusicUrl = `https://music.youtube.com/watch?v=${track.youtubeId}`;
  const thumbUrl = `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`;

  const selectTrack = useCallback(
    (index: number, autoStart = true, dir?: 1 | -1) => {
      setDirection(dir ?? (index >= currentIndex ? 1 : -1));
      setCurrentIndex(index);
      setThumbError(false);
      if (autoStart) {
        setIsPlaying(true);
      }
    },
    [currentIndex],
  );

  const handlePrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    selectTrack(prevIdx, isPlaying, -1);
  }, [currentIndex, isPlaying, selectTrack]);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % PLAYLIST_TRACKS.length;
    selectTrack(nextIdx, isPlaying, 1);
  }, [currentIndex, isPlaying, selectTrack]);

  // Avança automaticamente quando a faixa atual termina no YouTube embed
  useEffect(() => {
    if (!isPlaying || typeof window === 'undefined') return;

    const handleMessage = (event: MessageEvent) => {
      if (typeof event.data !== 'string' || !event.origin.includes('youtube.com')) return;
      try {
        const parsed = JSON.parse(event.data) as { event?: string; info?: number };
        if (parsed.event === 'onStateChange' && parsed.info === 0) {
          const nextIdx = (currentIndex + 1) % PLAYLIST_TRACKS.length;
          selectTrack(nextIdx, true, 1);
        }
      } catch {
        // Ignora mensagens não JSON do embed
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isPlaying, currentIndex, selectTrack]);

  const slideOffset = prefersReduced ? 0 : 14 * direction;
  const trackTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.25, ease: 'easeOut' as const };

  return (
    <div className="relative py-2">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3.5">
          {/* Capa da faixa com halo sutil quando tocando + transição AnimatePresence */}
          <div
            className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-[2px] border bg-[var(--bg-surface)] transition-all duration-300 ${
              isPlaying
                ? 'border-[#2DD4BF]/70 shadow-[0_0_14px_rgba(45,212,191,0.28)]'
                : 'border-[var(--border-hairline)] shadow-none'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: slideOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -slideOffset }}
                transition={trackTransition}
                className="h-full w-full"
              >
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
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Equalizador de 4 barras com ritmos independentes ao tocar e recuo suave ao pausar */}
              <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {EQ_BARS.map((bar) => (
                  <motion.span
                    key={bar.id}
                    className={`h-3.5 w-[2px] origin-bottom rounded-[1px] transition-colors duration-300 ${
                      isPlaying
                        ? 'bg-[#2DD4BF]'
                        : 'bg-[var(--ink-muted)] opacity-55'
                    }`}
                    animate={
                      isPlaying && !prefersReduced
                        ? { scaleY: bar.keyframes }
                        : { scaleY: isPlaying ? 0.72 : 0.22 }
                    }
                    transition={
                      isPlaying && !prefersReduced
                        ? {
                            duration: bar.duration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: bar.delay,
                          }
                        : { duration: 0.25, ease: 'easeOut' }
                    }
                  />
                ))}
              </span>

              <span
                className={`font-mono text-[11px] font-medium transition-colors duration-200 ${
                  isPlaying ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-secondary)]'
                }`}
              >
                {isPlaying ? copy.playingStatus : copy.pausedStatus}
              </span>

              <AnimatePresence mode="wait" initial={false}>
                {track.tag && (
                  <motion.span
                    key={`tag-${track.id}`}
                    initial={{ opacity: 0, x: slideOffset * 0.6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -slideOffset * 0.6 }}
                    transition={trackTransition}
                    className="rounded-[2px] border border-[var(--border-hairline)] px-1.5 py-[1px] font-mono text-[10px] text-[var(--ink-muted)]"
                  >
                    {track.tag}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-0.5 min-w-0 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.a
                  key={`meta-${track.id}`}
                  href={ytMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: slideOffset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -slideOffset }}
                  transition={trackTransition}
                  className="group inline-flex w-full min-w-0 flex-col transition-colors hover:text-[var(--accent-primary)]"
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
                </motion.a>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Controles compactos com feedback tátil whileTap */}
        <div className="flex w-full shrink-0 items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 sm:w-auto sm:justify-end sm:border-t-0 sm:pt-0">
          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onClick={handlePrev}
              aria-label={copy.prevLabel}
              title={copy.prevLabel}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer sm:h-7 sm:w-7"
            >
              <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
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
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onClick={handleNext}
              aria-label={copy.nextLabel}
              title={copy.nextLabel}
              className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer sm:h-7 sm:w-7"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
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
            <span className="inline-flex overflow-hidden tabular-nums">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentIndex}
                  initial={prefersReduced ? false : { opacity: 0, y: 5 * direction }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -5 * direction }}
                  transition={prefersReduced ? { duration: 0 } : { duration: 0.18, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {currentIndex + 1}
                </motion.span>
              </AnimatePresence>
              <span>{`/${PLAYLIST_TRACKS.length}`}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Iframe YouTube sob demanda ao reproduzir (100% client-side, zero API key) */}
      {isPlaying && (
        <iframe
          ref={iframeRef}
          key={track.youtubeId}
          src={`https://www.youtube.com/embed/${track.youtubeId}?autoplay=1&rel=0&enablejsapi=1`}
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
