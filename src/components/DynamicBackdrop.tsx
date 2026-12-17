import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { resolvePublicAsset } from '../utils/assetUrl';
import { LottieLayer } from './LottieLayer';

export function DynamicBackdrop() {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    return undefined;
  }, []);

  if (theme !== 'dark' || prefersReduced || !isDesktop) {
    if (theme === 'dark' && isDesktop === false) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 50% 15%, rgba(15, 118, 110, 0.2), transparent 72%)',
          }}
        />
      );
    }
    return null;
  }

  const assetUrl = resolvePublicAsset(
    isDesktop ? '/animations/haze-bg-desktop.json' : '/animations/haze-bg-mobile.json',
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden select-none"
    >
      {/* Escala 1.15 corta a marca d'água no canto inferior direito preservando o centro vetorial */}
      <div className="h-full w-full scale-[1.15] opacity-40">
        <LottieLayer src={assetUrl} preserveAspectRatio="xMidYMid slice" />
      </div>

      {/* Fade nas bordas superior/inferior para fundir ao #071311 e garantir legibilidade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #071311 0%, rgba(7, 19, 17, 0.15) 18%, rgba(7, 19, 17, 0.1) 78%, #071311 100%)',
        }}
      />
    </div>
  );
}
