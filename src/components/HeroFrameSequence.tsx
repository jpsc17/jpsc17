import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { resolvePublicAsset } from '../utils/assetUrl';

const DEFAULT_FRAME_COUNT = 97;
const DEFAULT_FPS = 24;

interface HeroFrameSequenceProps {
  frameCount?: number;
  fps?: number;
}

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(4, '0');
  return resolvePublicAsset(`/frames/frame_${padded}.webp`);
}

function drawCoverFrame(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !img.complete || img.naturalWidth === 0) return;

  const cw = canvas.width;
  const ch = canvas.height;
  if (cw === 0 || ch === 0) return;

  ctx.clearRect(0, 0, cw, ch);

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = cw / ch;

  let drawW = cw;
  let drawH = ch;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = cw;
    drawH = cw / imgRatio;
    offsetY = (ch - drawH) / 2;
  } else {
    drawH = ch;
    drawW = ch * imgRatio;
    offsetX = (cw - drawW) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Renderiza a sequência WebP em <canvas> no fundo do bloco #github (Modo Escuro).
 * Caso precise re-extrair via FFmpeg no futuro:
 * ffmpeg -i public/animations/dithering-earth.mp4 -vf "fps=24,scale='min(1280,iw)':-2" -c:v libwebp -q:v 80 public/frames/frame_%04d.webp
 */
export function HeroFrameSequence({
  frameCount = DEFAULT_FRAME_COUNT,
  fps = DEFAULT_FPS,
}: HeroFrameSequenceProps) {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || theme !== 'dark') {
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;
    let rafId = 0;
    let currentFrame = 0;
    let lastTick = 0;
    let isInView = true;
    let isTabVisible = document.visibilityState !== 'hidden';

    const frameIntervalMs = 1000 / Math.max(1, fps);
    const images: Array<HTMLImageElement | null> = Array.from(
      { length: frameCount },
      () => null,
    );

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(container.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(container.clientHeight * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      const activeImg = images[currentFrame] ?? images[0];
      if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
        drawCoverFrame(canvas, activeImg);
      }
    };

    const loadFrame = (index: number, isInitial = false): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = isInitial ? 'sync' : 'async';
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          const storeAndMaybeDraw = () => {
            if (cancelled) return;
            images[index] = img;
            if (isInitial || index === currentFrame) {
              syncCanvasSize();
            }
            resolve();
          };
          if (typeof img.decode === 'function') {
            img.decode().then(storeAndMaybeDraw, storeAndMaybeDraw);
          } else {
            storeAndMaybeDraw();
          }
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(index);
      });

    syncCanvasSize();

    // LCP / Zero tela preta: desenha frame_0001.webp imediatamente ao montar
    void loadFrame(0, true).then(async () => {
      if (cancelled || prefersReduced) return;
      const batchSize = 6;
      for (let start = 1; start < frameCount; start += batchSize) {
        if (cancelled) break;
        const batch: Array<Promise<void>> = [];
        for (let idx = start; idx < Math.min(frameCount, start + batchSize); idx += 1) {
          batch.push(loadFrame(idx, false));
        }
        await Promise.all(batch);
      }
    });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncCanvasSize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', syncCanvasSize);
    }

    const tickLoop = (now: number) => {
      if (cancelled) return;
      if (isInView && isTabVisible && !prefersReduced) {
        if (now - lastTick >= frameIntervalMs) {
          lastTick = now - ((now - lastTick) % frameIntervalMs);
          const nextIdx = (currentFrame + 1) % frameCount;
          const nextImg = images[nextIdx];
          if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
            currentFrame = nextIdx;
            drawCoverFrame(canvas, nextImg);
          }
        }
        rafId = window.requestAnimationFrame(tickLoop);
      } else {
        rafId = 0;
      }
    };

    const startLoopIfAllowed = () => {
      if (!cancelled && !prefersReduced && isInView && isTabVisible && rafId === 0) {
        lastTick = performance.now();
        rafId = window.requestAnimationFrame(tickLoop);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          if (isInView) {
            startLoopIfAllowed();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 },
      );
      io.observe(container);
    }

    const handleVisibility = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (isTabVisible) {
        startLoopIfAllowed();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    if (!prefersReduced) {
      startLoopIfAllowed();
    }

    return () => {
      cancelled = true;
      stopLoop();
      io?.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', syncCanvasSize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme, prefersReduced, frameCount, fps]);

  if (theme !== 'dark') {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 -right-4 z-0 h-[260px] w-[260px] overflow-hidden select-none sm:-top-8 sm:-right-6 sm:h-[360px] sm:w-[360px] lg:h-[430px] lg:w-[430px] [mask-image:radial-gradient(circle_at_60%_60%,black_45%,transparent_95%)] [-webkit-mask-image:radial-gradient(circle_at_60%_60%,black_45%,transparent_95%)]"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block h-full w-full select-none scale-[1.18] opacity-40 mix-blend-lighten will-change-transform"
      />
    </div>
  );
}
