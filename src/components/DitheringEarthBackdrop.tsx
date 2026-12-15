import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { resolvePublicAsset } from '../utils/assetUrl';

export function DitheringEarthBackdrop() {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pausa automaticamente fora da viewport e reproduz ao retornar (apenas Modo Escuro)
  useEffect(() => {
    if (typeof window === 'undefined' || theme !== 'dark' || prefersReduced) {
      return;
    }

    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    if (typeof IntersectionObserver === 'undefined') {
      void video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [theme, prefersReduced]);

  if (theme !== 'dark' || prefersReduced) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 -right-4 z-0 h-[260px] w-[260px] overflow-hidden select-none sm:-top-8 sm:-right-6 sm:h-[360px] sm:w-[360px] lg:h-[430px] lg:w-[430px] [mask-image:radial-gradient(circle_at_60%_60%,black_45%,transparent_95%)] [-webkit-mask-image:radial-gradient(circle_at_60%_60%,black_45%,transparent_95%)]"
    >
      <video
        ref={videoRef}
        src={resolvePublicAsset('/animations/dithering-earth.mp4')}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none h-full w-full select-none object-cover scale-[1.18] opacity-40 mix-blend-lighten"
      />
    </div>
  );
}
