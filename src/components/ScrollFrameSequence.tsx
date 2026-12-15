import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';

const FRAME_COUNT = 63;

function getFrameUrl(index: number): string {
  const padded = String(Math.max(0, Math.min(FRAME_COUNT - 1, index)) + 1).padStart(3, '0');
  return resolvePublicAsset(`/frames/hero-core/frame_${padded}.webp`);
}

function drawCoverFrame(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !img.complete || img.naturalWidth === 0) return;

  const cw = canvas.width;
  const ch = canvas.height;
  if (cw === 0 || ch === 0) return;

  ctx.fillStyle = '#071311';
  ctx.fillRect(0, 0, cw, ch);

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

export function ScrollFrameSequence() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].heroCoreSequence;

  const containerRef = useRef<HTMLElement>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameCounterRef = useRef<HTMLSpanElement>(null);

  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: FRAME_COUNT }, () => null),
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  // Preload progressivo (frame inicial imediato + restante em lotes) e redimensionamento Retina
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const initialIndex = prefersReduced ? FRAME_COUNT - 1 : 0;
    currentFrameRef.current = initialIndex;
    if (frameCounterRef.current) {
      frameCounterRef.current.textContent = `${String(initialIndex + 1).padStart(2, '0')} / ${FRAME_COUNT}`;
    }

    const syncCanvasSizeAndDraw = () => {
      const box = stageBoxRef.current;
      const canvas = canvasRef.current;
      if (!box || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(box.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(box.clientHeight * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }

      const targetImg = imagesRef.current[currentFrameRef.current];
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
        drawCoverFrame(canvas, targetImg);
      } else {
        const firstLoaded = imagesRef.current.find(
          (img) => img !== null && img.complete && img.naturalWidth > 0,
        );
        if (firstLoaded) {
          drawCoverFrame(canvas, firstLoaded);
        }
      }
    };

    const scheduleDraw = () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        if (!cancelled) syncCanvasSizeAndDraw();
      });
    };

    const loadFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const existing = imagesRef.current[idx];
        if (existing && existing.complete) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[idx] = img;
          if (idx === currentFrameRef.current || idx === initialIndex) {
            scheduleDraw();
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(idx);
      });

    syncCanvasSizeAndDraw();

    let observer: ResizeObserver | undefined;
    if (stageBoxRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(syncCanvasSizeAndDraw);
      observer.observe(stageBoxRef.current);
    } else {
      window.addEventListener('resize', syncCanvasSizeAndDraw);
    }

    // Carrega o primeiro frame visível imediatamente; se reduzido, fica só nele
    void loadFrame(initialIndex).then(async () => {
      if (cancelled || prefersReduced) return;
      const batchSize = 6;
      for (let start = 0; start < FRAME_COUNT; start += batchSize) {
        if (cancelled) break;
        const batch: Promise<void>[] = [];
        for (let idx = start; idx < Math.min(FRAME_COUNT, start + batchSize); idx += 1) {
          if (idx !== initialIndex) {
            batch.push(loadFrame(idx));
          }
        }
        await Promise.all(batch);
      }
    });

    return () => {
      cancelled = true;
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (observer) observer.disconnect();
      else window.removeEventListener('resize', syncCanvasSizeAndDraw);
    };
  }, [prefersReduced]);

  // Sincronia 60fps com scroll suavizado (redesenha apenas quando o índice muda)
  useEffect(() => {
    if (prefersReduced) return;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const nextIndex = Math.min(FRAME_COUNT - 1, Math.round(clamped * (FRAME_COUNT - 1)));
      if (nextIndex === currentFrameRef.current) return;

      currentFrameRef.current = nextIndex;
      if (frameCounterRef.current) {
        frameCounterRef.current.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${FRAME_COUNT}`;
      }

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const img = imagesRef.current[nextIndex];
        if (img && img.complete && img.naturalWidth > 0) {
          drawCoverFrame(canvas, img);
        }
      });
    });

    return () => unsubscribe();
  }, [prefersReduced, smoothProgress]);

  const stageContent = (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col gap-3 lg:col-span-5">
        <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
          {copy.eyebrow}
        </span>
        <h2 className="font-display text-[26px] leading-[1.18] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[32px] text-balance">
          {copy.heading}
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
          {copy.subtitle}
        </p>

        {!prefersReduced && (
          <div className="mt-2 inline-flex w-fit items-center gap-2 border-l-2 border-l-[var(--accent-primary)] pl-3 font-mono text-xs text-[var(--ink-secondary)]">
            <span>{copy.scrollHint}</span>
            <span aria-hidden="true" className="text-[var(--accent-primary)]">
              ↓
            </span>
          </div>
        )}
      </div>

      <div className="lg:col-span-7">
        {/* Em Light Mode: moldura editorial escura intencional; em Dark Mode: máscara radial fundindo com #071311 */}
        <div
          ref={stageBoxRef}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[#071311] dark:border-transparent dark:[mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_72%,transparent_100%)]"
        >
          <canvas
            ref={canvasRef}
            aria-label={copy.heading}
            className="block h-full w-full"
          />

          <div className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-2 rounded-[2px] border border-[#1A3631] bg-[#071311]/85 px-2.5 py-1 font-mono text-[11px] text-[#99B5AC] backdrop-blur-xs">
            <span className="text-[#2DD4BF]">{copy.frameLabel}</span>
            <span ref={frameCounterRef} className="tabular-nums text-[#F0FDF9]">
              {prefersReduced ? `${FRAME_COUNT} / ${FRAME_COUNT}` : `01 / ${FRAME_COUNT}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  if (prefersReduced) {
    return (
      <section
        ref={containerRef}
        aria-label={copy.heading}
        className="relative z-10 border-b border-[var(--border-hairline)] py-14 sm:py-16"
      >
        {stageContent}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={copy.heading}
      className="relative z-10 min-h-[165vh] border-b border-[var(--border-hairline)] sm:min-h-[185vh]"
    >
      <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center py-10 sm:py-12">
        {stageContent}
      </div>
    </section>
  );
}
