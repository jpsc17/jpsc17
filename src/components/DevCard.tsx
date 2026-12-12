import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGithubStats } from '../context/GithubStatsContext';
import { useLanguage } from '../context/LanguageContext';
import certificadosData from '../data/certificados.json';
import { EXPERIENCE, PROFILE } from '../data/profile';
import projectsData from '../data/projects.json';
import { UI_COPY } from '../i18n/translations';
import { resolvePublicAsset } from '../utils/assetUrl';
import { calculateAge } from '../utils/dateUtils';
import { TechIcon } from './TechIcon';

const CORE_STACK = ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'React', 'Next.js'];
const MAX_TILT_DEG = 6;

function formatExperienceYears(
  startYear: number,
  startMonth: number,
  yearsSuffix: string,
): string {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1,
  );
  const years = totalMonths / 12;
  return `${years.toFixed(1)}${yearsSuffix}`;
}

export function DevCard() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].devCard;

  const cardRef = useRef<HTMLDivElement>(null);
  const { stats } = useGithubStats();

  const [photoStep, setPhotoStep] = useState<0 | 1 | 2>(0);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 70 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const pointerMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      setCanTilt(pointerMq.matches && !motionMq.matches);
    };

    updateCapability();

    pointerMq.addEventListener('change', updateCapability);
    motionMq.addEventListener('change', updateCapability);

    return () => {
      pointerMq.removeEventListener('change', updateCapability);
      motionMq.removeEventListener('change', updateCapability);
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    const rotateY = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, (x - 0.5) * 12));
    const rotateX = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, (0.5 - y) * 12));

    setIsHovering(true);
    setTilt({ rotateX, rotateY });
    setGlare({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const photoSrc =
    photoStep === 0
      ? resolvePublicAsset('/foto-perfil.png')
      : resolvePublicAsset('/foto-perfil.webp');

  const handlePhotoError = () => {
    setPhotoStep((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
  };

  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );
  const totalProjects = projectsData.length;
  const totalCertificates = certificadosData.length;
  const expLabel = formatExperienceYears(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
    copy.yearsSuffix,
  );

  const leftStats = [
    { value: String(totalProjects), code: 'PRJ', title: copy.statTitles.PRJ },
    { value: String(totalCertificates), code: 'CRT', title: copy.statTitles.CRT },
    { value: expLabel, code: 'EXP', title: copy.statTitles.EXP },
  ];

  const rightStats = [
    { value: String(stats.summary.totalCommits), code: 'CMT', title: copy.statTitles.CMT },
    { value: String(stats.summary.totalRepos), code: 'REP', title: copy.statTitles.REP },
    { value: '2027', code: 'ADS', title: copy.statTitles.ADS },
  ];

  const transformStyle = canTilt
    ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
    : undefined;

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: transformStyle,
          transition: isHovering ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
        }}
        className="rounded-2xl bg-gradient-to-b from-slate-500/45 via-slate-700/40 to-[#2DD4BF]/35 p-[1px] will-change-transform"
      >
        <div className="relative overflow-hidden rounded-[15px] border border-slate-700/60 bg-gradient-to-b from-[#162032] via-[#111A2C] to-[#0B1220]">
          {/* Textura micro-grid discreta */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(226, 232, 240, 0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.9) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Reflexo especular sutil atrás do frame da foto para nunca cobrir o rosto */}
          {canTilt && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
              style={{
                opacity: isHovering ? 1 : 0,
                background: `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(224,247,250,0.08), rgba(45,212,191,0.04) 40%, transparent 70%)`,
              }}
            />
          )}

          {/* 1. Cabeçalho da Ficha */}
          <div className="relative z-10 flex items-center justify-between border-b border-slate-700/50 px-4 py-2.5 font-mono text-[10px] tracking-[0.12em]">
            <span className="inline-flex items-center gap-2 text-slate-400">
              <img
                src={resolvePublicAsset('/logo-jp.png')}
                alt="Logo João Paulo Gomes"
                className="h-5 w-5 object-contain"
              />
              <span>{copy.headerTag}</span>
            </span>
            <span
              suppressHydrationWarning
              className="font-semibold text-[#2DD4BF]"
            >{`${copy.ageUnit} ${age} · ${copy.roleTag}`}</span>
          </div>

          {/* 2. Frame dedicado para a Foto (sem névoa escura sobre o rosto) */}
          <div className="relative z-10 mx-4 mt-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-700/60 bg-[#0B1120]">
              {/* Corner brackets táticos nos 4 cantos */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-2 z-20 h-3 w-3 border-l-2 border-t-2 border-[#2DD4BF]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 z-20 h-3 w-3 border-r-2 border-t-2 border-[#2DD4BF]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 z-20 h-3 w-3 border-b-2 border-l-2 border-[#2DD4BF]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 z-20 h-3 w-3 border-b-2 border-r-2 border-[#2DD4BF]/60"
              />

              {photoStep < 2 ? (
                <img
                  src={photoSrc}
                  alt={PROFILE.name}
                  loading="eager"
                  decoding="async"
                  onError={handlePhotoError}
                  className="h-full w-full object-cover object-[50%_20%] contrast-[1.06] brightness-[1.04]"
                />
              ) : (
                <div
                  aria-label={PROFILE.name}
                  className="flex h-full w-full items-center justify-center bg-[#0D1627] font-display text-4xl font-bold tracking-tight text-slate-200"
                >
                  JP
                </div>
              )}

              {/* Vinheta restrita apenas aos últimos ~10% inferiores para legibilidade das micro-tags */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-[#0B1120]/80 to-transparent"
              />

              <div className="absolute bottom-2 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="rounded bg-[#0B1120]/75 px-1.5 py-0.5 text-slate-200 backdrop-blur-sm">
                  {copy.locationTag}
                </span>
                <span className="rounded bg-[#0B1120]/75 px-1.5 py-0.5 text-slate-200 backdrop-blur-sm">
                  {copy.orgTag}
                </span>
              </div>
            </div>
          </div>

          {/* 3. Identidade */}
          <div className="relative z-10 px-4 pb-3 pt-3.5 text-center">
            <p className="font-display text-base font-bold tracking-wide text-white">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              {copy.classLine}
            </p>
          </div>

          {/* 4. Grade de 6 Atributos Reais (2 colunas x 3 linhas) */}
          <div className="relative z-10 px-5 pb-3">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700/70 to-transparent" />

            <div className="grid grid-cols-2 gap-x-6 py-3">
              <div className="space-y-2 border-r border-white/10 pr-4">
                {leftStats.map((item) => (
                  <div
                    key={item.code}
                    title={item.title}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <span
                      suppressHydrationWarning={item.code === 'EXP'}
                      className="font-display text-lg font-bold tracking-tight text-white"
                    >
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      {item.code}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {rightStats.map((item) => (
                  <div
                    key={item.code}
                    title={item.title}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <span className="font-display text-lg font-bold tracking-tight text-white">
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      {item.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700/70 to-transparent" />
          </div>

          {/* 5. Rodapé da Carta */}
          <div className="relative z-10 px-4 pb-4 pt-2">
            <div className="flex flex-wrap justify-center gap-1.5">
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700/70 bg-[#0B1221]/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-300"
                >
                  <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2">
              <a
                href="#metricas"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
              >
                <span>{copy.githubMetricsLink}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={resolvePublicAsset('/curriculo.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>{copy.resumeLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
