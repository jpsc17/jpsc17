import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { LottieHandle, LottieSvg as LottieSvgType } from 'lottie-react';

interface LottieLayerProps {
  src: string;
  className?: string;
  preserveAspectRatio?: string;
  active?: boolean;
}

export function LottieLayer({
  src,
  className = 'h-full w-full',
  preserveAspectRatio = 'xMidYMid slice',
  active = true,
}: LottieLayerProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<LottieHandle | null>(null);
  const inViewRef = useRef(true);

  const [LottieComp, setLottieComp] = useState<typeof LottieSvgType | null>(null);
  const [animationData, setAnimationData] = useState<object | null>(null);

  // Lazy load da lib lottie-react + fetch apenas do JSON ativo (100% client-side / SSR-safe)
  useEffect(() => {
    if (typeof window === 'undefined' || !active || prefersReduced) {
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    void Promise.all([
      import('lottie-react'),
      fetch(src, { signal: controller.signal }).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<object>;
      }),
    ])
      .then(([mod, json]) => {
        if (cancelled) return;
        setLottieComp(() => mod.LottieSvg);
        setAnimationData(json);
      })
      .catch(() => {
        // Silencia cancelamentos de abort ou indisponibilidade transitória de rede
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [src, active, prefersReduced]);

  // Pausa automaticamente ao sair da viewport e retoma ao voltar
  useEffect(() => {
    if (typeof window === 'undefined' || !active || prefersReduced) return;
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        inViewRef.current = isVisible;
        if (isVisible) {
          lottieRef.current?.play();
        } else {
          lottieRef.current?.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active, prefersReduced, animationData]);

  if (!active || prefersReduced) {
    return null;
  }

  return (
    <div ref={wrapperRef} className={className} aria-hidden="true">
      {LottieComp && animationData ? (
        <LottieComp
          lottieRef={lottieRef}
          src={animationData}
          loop
          autoplay
          rendererSettings={{ preserveAspectRatio }}
          subscriptions={{
            ready: () => {
              if (!inViewRef.current) {
                lottieRef.current?.pause();
              }
            },
          }}
          className="h-full w-full"
        />
      ) : null}
    </div>
  );
}
