import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';

const FRAME_COUNT = 63;

function buildActiveIndices(isMobile: boolean): number[] {
  if (!isMobile) {
    return Array.from({ length: FRAME_COUNT }, (_, idx) => idx);
  }
  // Passo de 3 em 3 no mobile (~21 quadros) para scroll 100% fluido
  const indices: number[] = [];
  for (let idx = 0; idx < FRAME_COUNT; idx += 3) {
    indices.push(idx);
  }
  if (indices[indices.length - 1] !== FRAME_COUNT - 1) {
    indices.push(FRAME_COUNT - 1);
  }
  return indices;
}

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
  const activeIndicesRef = useRef<number[]>(buildActiveIndices(false));
  const currentSlotRef = useRef<number>(0);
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

  // Preload progressivo disparado ao se aproximar da viewport + passo 2 no mobile + Retina DPR
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    let startedPreload = false;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const activeIndices = buildActiveIndices(isMobile);
    activeIndicesRef.current = activeIndices;

    const initialSlot = prefersReduced ? activeIndices.length - 1 : 0;
    currentSlotRef.current = initialSlot;
    if (frameCounterRef.current) {
      frameCounterRef.current.textContent = `${String(initialSlot + 1).padStart(2, '0')} / ${activeIndices.length}`;
    }

    const syncCanvasSizeAndDraw = () => {
      const box = stageBoxRef.current;
      const canvas = canvasRef.current;
      if (!box || !canvas) return;
      const dpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(box.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(box.clientHeight * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }

      const targetFrameIdx = activeIndicesRef.current[currentSlotRef.current] ?? 0;
      const targetImg = imagesRef.current[targetFrameIdx];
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

    const loadFrame = (frameIndex: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const existing = imagesRef.current[frameIndex];
        if (existing && existing.complete) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return;
          const finishLoad = () => {
            if (cancelled) return;
            imagesRef.current[frameIndex] = img;
            const activeFrameIdx = activeIndicesRef.current[currentSlotRef.current] ?? 0;
            if (frameIndex === activeFrameIdx || frameIndex === activeIndices[initialSlot]) {
              scheduleDraw();
            }
            resolve();
          };
          if (typeof img.decode === 'function') {
            img.decode().then(finishLoad, finishLoad);
          } else {
            finishLoad();
          }
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(frameIndex);
      });

    const startPreload = () => {
      if (startedPreload || cancelled) return;
      startedPreload = true;

      const firstFrameIndex = activeIndices[initialSlot] ?? 0;
      void loadFrame(firstFrameIndex).then(async () => {
        if (cancelled || prefersReduced) return;
        const batchSize = isMobile ? 2 : 4;
        const remainingIndices = activeIndices.filter((idx) => idx !== firstFrameIndex);
        for (let start = 0; start < remainingIndices.length; start += batchSize) {
          if (cancelled) break;
          const chunk = remainingIndices.slice(start, start + batchSize);
          await Promise.all(chunk.map((idx) => loadFrame(idx)));
          await new Promise<void>((r) => window.setTimeout(r, isMobile ? 24 : 12));
        }
      });
    };

    syncCanvasSizeAndDraw();

    let resizeObserver: ResizeObserver | undefined;
    if (stageBoxRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncCanvasSizeAndDraw);
      resizeObserver.observe(stageBoxRef.current);
    } else {
      window.addEventListener('resize', syncCanvasSizeAndDraw);
    }

    let io: IntersectionObserver | undefined;
    const container = containerRef.current;
    if (container && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io?.disconnect();
            startPreload();
          }
        },
        { rootMargin: '400px 0px' },
      );
      io.observe(container);
    } else {
      startPreload();
    }

    return () => {
      cancelled = true;
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      io?.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', syncCanvasSizeAndDraw);
    };
  }, [prefersReduced]);

  // Sincronia 60fps com scroll suavizado (redesenha apenas quando o slot muda)
  useEffect(() => {
    if (prefersReduced) return;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const indices = activeIndicesRef.current;
      const totalSlots = indices.length;
      const clamped = Math.max(0, Math.min(1, latest));
      const nextSlot = Math.min(totalSlots - 1, Math.round(clamped * (totalSlots - 1)));
      if (nextSlot === currentSlotRef.current) return;

      currentSlotRef.current = nextSlot;
      if (frameCounterRef.current) {
        frameCounterRef.current.textContent = `${String(nextSlot + 1).padStart(2, '0')} / ${totalSlots}`;
      }

      const targetFrameIdx = indices[nextSlot] ?? 0;
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const img = imagesRef.current[targetFrameIdx];
        if (img && img.complete && img.naturalWidth > 0) {
          drawCoverFrame(canvas, img);
        }
      });
    });

    return () => unsubscribe();
  }, [prefersReduced, smoothProgress]);

  const stageContent = (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:gap-8 lg:grid-cols-12 lg:gap-10">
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
          <div className="mt-1 inline-flex w-fit items-center gap-2 border-l-2 border-l-[var(--accent-primary)] pl-3 font-mono text-xs text-[var(--ink-secondary)]">
            <span>{copy.scrollHint}</span>
            <span aria-hidden="true" className="text-[var(--accent-primary)]">
              ↓
            </span>
          </div>
        )}
      </div>

      <div className="w-full lg:col-span-7">
        {/* Light Mode: moldura escura intencional; Dark Mode: canvas transparente + lighten + máscara radial */}
        <div
          ref={stageBoxRef}
          className="relative aspect-video w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[#071311] md:aspect-[16/10] dark:border-transparent dark:bg-transparent"
        >
          <canvas
            ref={canvasRef}
            aria-label={copy.heading}
            className="block h-full w-full will-change-transform dark:mix-blend-lighten dark:[mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,black_55%,transparent_100%)] dark:[-webkit-mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,black_55%,transparent_100%)]"
          />

          <div className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-2 rounded-[2px] border border-[#1A3631] bg-[#071311]/92 px-2.5 py-1 font-mono text-[11px] text-[#99B5AC]">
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
        className="relative border-b border-[var(--border-hairline)] py-12 sm:py-16"
      >
        {stageContent}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={copy.heading}
      className="relative min-h-[125svh] border-b border-[var(--border-hairline)] md:min-h-[180svh]"
    >
      <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] items-center py-8 sm:py-12">
        {stageContent}
      </div>
    </section>
  );
}
