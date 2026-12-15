import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { useGithubStats } from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { useBelemClock } from '../hooks/useBelemClock';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';
import { DynamicBackdrop } from './DynamicBackdrop';

function computeYearsNumeric(startYear: number, startMonth: number): number {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1,
  );
  return Number((totalMonths / 12).toFixed(1));
}

function CountUpMetric({
  target,
  suffix = '',
  decimals = 0,
  decimalSep = '.',
  className = '',
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  decimalSep?: string;
  className?: string;
}) {
  const formatVal = (val: number) => {
    const fixed = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    return `${decimalSep !== '.' ? fixed.replace('.', decimalSep) : fixed}${suffix}`;
  };

  const [display, setDisplay] = useState<string>(() => formatVal(target));
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setDisplay(formatVal(target));
    if (typeof window === 'undefined' || hasAnimatedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = elRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 740;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = target * eased;
          setDisplay(formatVal(t >= 1 ? target : current));
          if (t < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, decimals, decimalSep, suffix]);

  return (
    <span ref={elRef} className={className}>
      {display}
    </span>
  );
}

export function Hero() {
  const { lang } = useLanguage();
  const { stats } = useGithubStats();
  const belemClock = useBelemClock();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].hero;

  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanHoverTilt(finePointer && !prefersReduced);
  }, [prefersReduced]);

  const [photoStep, setPhotoStep] = useState<0 | 1 | 2>(0);
  const photoSrc =
    photoStep === 0
      ? resolvePublicAsset('/foto-perfil.png')
      : resolvePublicAsset('/foto-perfil.webp');

  const handlePhotoError = () => {
    setPhotoStep((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
  };

  const handleSectionMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!canHoverTilt || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const handlePhotoMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canHoverTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 5).toFixed(2)),
      ry: Number((px * 5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const totalCommits = stats.summary.totalCommits;
  const totalCerts = certificadosData.length;
  const expYearsNumeric = computeYearsNumeric(EXPERIENCE.startYear, EXPERIENCE.startMonth);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      onMouseMove={handleSectionMouseMove}
      style={{ '--spot-x': '50%', '--spot-y': '35%' } as React.CSSProperties}
      className="relative z-10 scroll-mt-20 overflow-x-clip px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20"
    >
      <DynamicBackdrop />

      {/* Spotlight radial turquesa discreto acompanhando o cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-70 transition-opacity duration-300 dark:opacity-100"
        style={{
          background:
            'radial-gradient(620px circle at var(--spot-x) var(--spot-y), rgba(45, 212, 191, 0.08), transparent 60%)',
        }}
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Esquerda: Título editorial com máscara + resumo real + CTAs retangulares */}
          <div className="flex flex-col items-start gap-5 pt-1 lg:col-span-7">
            <div className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-35" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </span>
              <span className="font-mono text-xs font-medium tracking-[0.02em] text-[var(--ink-secondary)]">
                {copy.badge}
              </span>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={false}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: prefersReduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[44px] lg:text-[52px] lg:leading-[1.08] text-balance"
              >
                {copy.headline}
              </motion.h1>
            </div>

            <p className="max-w-prose text-base leading-[1.6] text-[var(--ink-secondary)] sm:text-[18px] sm:leading-[1.56] text-pretty">
              {copy.subtitleLead}{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {PROFILE.name}
              </strong>
              {copy.subtitleMid}{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">SEDUC-PA</strong>{' '}
              {copy.subtitleEnd}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projetos"
                className="group inline-flex items-center justify-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent-primary)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <span>{copy.primaryCta}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={resolvePublicAsset('/curriculo.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Direita: Retrato integrado ao dark/light (vinheta na base, aura Turquesa e tilt ±2.5deg) */}
          <div className="relative flex flex-col gap-2.5 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 bg-[radial-gradient(circle_at_55%_45%,rgba(15,118,110,0.12),transparent_68%)] dark:bg-[radial-gradient(circle_at_55%_45%,rgba(45,212,191,0.16),transparent_68%)]"
            />

            <div
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={resetTilt}
              style={
                canHoverTilt
                  ? {
                      transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
                  : undefined
              }
              className="group/photo relative overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)] will-change-transform"
            >
              {photoStep < 2 ? (
                <>
                  <img
                    src={photoSrc}
                    alt={copy.portraitAlt}
                    loading="eager"
                    decoding="async"
                    onError={handlePhotoError}
                    className="aspect-[4/3] w-full object-cover object-[50%_20%] contrast-[1.04] brightness-[0.98] transition-transform duration-500 ease-out group-hover/photo:scale-[1.02] dark:contrast-[1.06] dark:brightness-[0.93]"
                  />
                  {/* Vinheta suave apenas na borda inferior fundindo com #071311 sem escurecer o rosto */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
                    style={{
                      background:
                        'linear-gradient(to top, var(--bg-canvas) 0%, transparent 100%)',
                    }}
                  />
                </>
              ) : (
                <div
                  aria-label={PROFILE.name}
                  className="flex aspect-[4/3] w-full items-center justify-center font-display text-4xl font-bold text-[var(--ink-primary)]"
                >
                  JP
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                <span className="font-medium text-[var(--ink-primary)]">{PROFILE.name}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{belemClock}</span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa horizontal de métricas com count-up animado real nos 4 indicadores */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="flex flex-col gap-1 py-6 sm:pr-6">
            <CountUpMetric
              target={972}
              className="font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--accent-primary)] tabular-nums sm:text-[36px]"
            />
            <span className="font-mono text-xs font-medium tracking-[0.03em] text-[var(--ink-secondary)] uppercase">
              {copy.metrics.schools}
            </span>
          </div>

          <div className="flex flex-col gap-1 py-6 sm:px-6">
            <CountUpMetric
              target={totalCommits}
              suffix="+"
              className="font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--ink-primary)] tabular-nums sm:text-[36px]"
            />
            <span className="font-mono text-xs font-medium tracking-[0.03em] text-[var(--ink-secondary)] uppercase">
              {copy.metrics.commits}
            </span>
          </div>

          <a
            href="#certificados"
            className="group flex flex-col gap-1 py-6 transition-colors hover:bg-[var(--bg-surface-low)] sm:px-6 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)]"
          >
            <CountUpMetric
              target={totalCerts}
              className="font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--accent-primary)] tabular-nums sm:text-[36px]"
            />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.03em] text-[var(--ink-secondary)] uppercase transition-colors group-hover:text-[var(--accent-primary)]">
              <span>{copy.metrics.certificates}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </a>

          <div className="flex flex-col gap-1 py-6 sm:pl-6">
            <CountUpMetric
              target={expYearsNumeric}
              decimals={1}
              decimalSep={lang === 'pt' ? ',' : '.'}
              suffix="+"
              className="font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--ink-primary)] tabular-nums sm:text-[36px]"
            />
            <span className="font-mono text-xs font-medium tracking-[0.03em] text-[var(--ink-secondary)] uppercase">
              {copy.metrics.years}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
