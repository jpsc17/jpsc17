import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGithubStats } from '../context/GithubStatsContext';
import certificadosData from '../data/certificados.json';
import { EXPERIENCE, PROFILE } from '../data/profile';
import projectsData from '../data/projects.json';
import { resolvePublicAsset } from '../utils/assetUrl';
import { TechIcon } from './TechIcon';

const CORE_STACK = ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'React', 'Next.js'];
const MAX_TILT_DEG = 7;

function formatExperienceYears(startYear: number, startMonth: number): string {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1,
  );
  const years = totalMonths / 12;
  return `${years.toFixed(1)}A`;
}

export function DevCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { stats } = useGithubStats();

  const [photoStep, setPhotoStep] = useState<0 | 1 | 2>(0);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 30 });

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

    const rotateY = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, (x - 0.5) * 14));
    const rotateX = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, (0.5 - y) * 14));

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

  const totalProjects = projectsData.length;
  const totalCertificates = certificadosData.length;
  const expLabel = formatExperienceYears(EXPERIENCE.startYear, EXPERIENCE.startMonth);

  const leftStats = [
    { value: String(totalProjects), code: 'PRJ', title: 'Projetos em produção' },
    { value: String(totalCertificates), code: 'CRT', title: 'Certificados verificados' },
    { value: expLabel, code: 'EXP', title: 'Experiência na SEDUC-PA' },
  ];

  const rightStats = [
    { value: String(stats.summary.totalCommits), code: 'CMT', title: 'Commits históricos' },
    { value: String(stats.summary.totalRepos), code: 'REP', title: 'Repositórios no GitHub' },
    { value: '2026', code: 'ADS', title: 'Formação UNAMA' },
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
          {/* Textura micro-grid discreta de card colecionável */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(226, 232, 240, 0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.9) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Reflexo radial especular sutil */}
          {canTilt && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
              style={{
                opacity: isHovering ? 1 : 0,
                background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(224,247,250,0.11), rgba(45,212,191,0.06) 35%, transparent 70%)`,
              }}
            />
          )}

          {/* 1. Topo: Identidade + Foto */}
          <div className="relative z-10 flex items-stretch">
            <div className="flex w-[96px] shrink-0 flex-col justify-between py-4 pl-4 pr-2">
              <div>
                <p className="font-display text-4xl font-bold leading-none tracking-tight text-white">
                  26
                </p>
                <p className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#2DD4BF] uppercase">
                  FULL-STACK
                </p>
              </div>

              <div className="space-y-1 border-t border-slate-700/60 pt-2.5 font-mono text-[10px] tracking-wider text-slate-400">
                <p>PA · BR</p>
                <p>SEDUC-PA</p>
              </div>
            </div>

            <div className="relative h-44 flex-1 overflow-hidden sm:h-48">
              {photoStep < 2 ? (
                <img
                  src={photoSrc}
                  alt={PROFILE.name}
                  loading="eager"
                  decoding="async"
                  onError={handlePhotoError}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div
                  aria-label={PROFILE.name}
                  className="flex h-full w-full items-center justify-center bg-[#0D1627] font-display text-4xl font-bold tracking-tight text-slate-200"
                >
                  JP
                </div>
              )}

              {/* Máscara suave integrando retrato ao fundo da carta */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, #111A2C 0%, rgba(17,26,44,0.6) 28%, transparent 65%), linear-gradient(to right, #111A2C 0%, transparent 22%)',
                }}
              />
            </div>
          </div>

          {/* 2. Faixa de Nome (Divisor central) */}
          <div className="relative z-10 px-5 pb-3 pt-1 text-center">
            <div className="mb-3 h-px w-full bg-gradient-to-r from-transparent via-slate-500/50 to-transparent" />
            <p className="font-display text-[15px] font-bold tracking-[0.14em] text-white uppercase">
              JOÃO PAULO GOMES
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              Estagiário de TI · SEDUC-PA · ADS UNAMA
            </p>
          </div>

          {/* 3. Grade de 6 Atributos Reais (2 colunas x 3 linhas) */}
          <div className="relative z-10 px-5 py-3">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700/70 to-transparent" />

            <div className="relative grid grid-cols-2 gap-x-6 py-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 top-3 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-slate-700/75 to-transparent"
              />

              <div className="space-y-2">
                {leftStats.map((item) => (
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

          {/* 4. Rodapé da Carta */}
          <div className="relative z-10 px-5 pb-4 pt-2">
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

            <div className="mt-3.5 text-center">
              <a
                href="#metricas"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
              >
                <span>Ver métricas no GitHub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
