import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { useGithubStats } from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { useBelemClock } from '../hooks/useBelemClock';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';

function computeYearsDisplay(startYear: number, startMonth: number, decimalSep: string): string {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1,
  );
  const years = totalMonths / 12;
  return `${years.toFixed(1).replace('.', decimalSep)}+`;
}

function CountUpMetric({
  target,
  suffix = '',
  className = '',
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(target);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setDisplay(target);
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

        const duration = 680;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // cubic-bezier(0.22, 1, 0.36, 1)-like easeOutQuart
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(target * eased));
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
  }, [target]);

  return (
    <span ref={elRef} className={className}>
      {`${display}${suffix}`}
    </span>
  );
}

export function Hero() {
  const { lang } = useLanguage();
  const { stats } = useGithubStats();
  const belemClock = useBelemClock();
  const copy = UI_COPY[lang].hero;

  const [photoStep, setPhotoStep] = useState<0 | 1 | 2>(0);
  const photoSrc =
    photoStep === 0
      ? resolvePublicAsset('/foto-perfil.png')
      : resolvePublicAsset('/foto-perfil.webp');

  const handlePhotoError = () => {
    setPhotoStep((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
  };

  const totalCommits = stats.summary.totalCommits;
  const totalCerts = certificadosData.length;
  const expYearsLabel = computeYearsDisplay(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
    lang === 'pt' ? ',' : '.',
  );

  return (
    <section
      id="inicio"
      className="relative z-10 scroll-mt-20 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Esquerda: Título editorial forte, resumo real e CTAs retangulares (2px) */}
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

            <h1 className="font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[44px] lg:text-[52px] lg:leading-[1.08] text-balance">
              {copy.headline}
            </h1>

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
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[var(--border-hairline)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--bg-surface-container)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Direita: Foto retangular limpa (2px) + legenda técnica */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            <div className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface-container)]">
              {photoStep < 2 ? (
                <img
                  src={photoSrc}
                  alt={copy.portraitAlt}
                  loading="eager"
                  decoding="async"
                  onError={handlePhotoError}
                  className="aspect-[4/3] w-full object-cover object-[50%_20%]"
                />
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
                  className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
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
                  className="group inline-flex items-center gap-0.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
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

        {/* Faixa horizontal de métricas com divisórias de 1px */}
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
            <span className="font-display text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--ink-primary)] tabular-nums sm:text-[36px]">
              {expYearsLabel}
            </span>
            <span className="font-mono text-xs font-medium tracking-[0.03em] text-[var(--ink-secondary)] uppercase">
              {copy.metrics.years}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
