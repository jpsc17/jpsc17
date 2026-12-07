import { useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Github,
  Lock,
  MonitorPlay,
} from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import type { Project, ProjectCategory } from '../types/project';
import { TechIcon } from './TechIcon';

interface ProjectCardProps {
  project: Project;
  onPreview: (project: Project) => void;
  isWide?: boolean;
  index: number;
}

const MAX_VISIBLE_STACK = 6;

function CategoryBlueprint({
  category,
  isWide,
}: {
  category: ProjectCategory;
  isWide?: boolean;
}) {
  if (category === 'Full-Stack') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-xl border border-slate-800/80 bg-[#080E1C] ${
          isWide ? 'h-24' : 'h-20'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,229,153,0.14),transparent_60%)]" />
        <svg
          className="h-full w-full opacity-75 transition-transform duration-700 ease-out group-hover:scale-105"
          viewBox="0 0 360 96"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M36 48H132M228 48H324M132 48L180 24L228 48L180 72L132 48Z"
            stroke="rgba(0,229,153,0.38)"
            strokeWidth="1.2"
          />
          <circle cx="36" cy="48" r="5" fill="#00E599" fillOpacity="0.65" />
          <circle cx="132" cy="48" r="4" fill="#22D3EE" fillOpacity="0.7" />
          <circle cx="180" cy="24" r="4" fill="#00E599" fillOpacity="0.8" />
          <circle cx="180" cy="72" r="4" fill="#00E599" fillOpacity="0.5" />
          <circle cx="228" cy="48" r="4" fill="#22D3EE" fillOpacity="0.7" />
          <circle cx="324" cy="48" r="5" fill="#00E599" fillOpacity="0.65" />
          <rect
            x="166"
            y="38"
            width="28"
            height="20"
            rx="5"
            fill="#0D1425"
            stroke="rgba(34,211,238,0.45)"
          />
        </svg>
        <span className="absolute bottom-2 right-3 font-mono text-[10px] tracking-widest text-emerald-400/70 uppercase">
          Client · API · DB
        </span>
      </div>
    );
  }

  if (category === 'Dados & BI') {
    const bars = [32, 54, 42, 74, 62, 86, 68, 92];
    return (
      <div
        aria-hidden="true"
        className={`relative flex items-end overflow-hidden rounded-xl border border-slate-800/80 bg-[#080E1C] px-4 pt-4 ${
          isWide ? 'h-24' : 'h-20'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.14),transparent_60%)]" />
        <div className="relative flex h-full w-full items-end gap-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          {bars.map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#00E599]/25 via-[#00E599]/55 to-[#22D3EE]/80 transition-all duration-500"
              style={{
                height: `${height}%`,
                opacity: 0.45 + i * 0.06,
              }}
            />
          ))}
        </div>
        <span className="absolute right-3 top-2 font-mono text-[10px] tracking-widest text-cyan-300/75 uppercase">
          KPI · ETL · BI
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-slate-800/80 bg-[#080E1C] p-3 ${
        isWide ? 'h-24' : 'h-20'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,229,153,0.12),transparent_65%)]" />
      <div className="relative flex h-full items-center justify-center gap-3 transition-transform duration-700 ease-out group-hover:scale-105">
        <div className="h-full w-32 rounded-lg border border-slate-700/70 bg-[#0D1425] p-2">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
          </div>
          <div className="mt-2 h-2 w-20 rounded bg-[#00E599]/35" />
          <div className="mt-1.5 h-1.5 w-14 rounded bg-slate-700" />
        </div>
        <div className="h-12 w-10 rounded-md border border-[#00E599]/30 bg-[#0D1425] p-1.5">
          <div className="h-1.5 w-5 rounded bg-cyan-400/50" />
          <div className="mt-1.5 h-1 w-6 rounded bg-slate-700" />
          <div className="mt-1 h-1 w-4 rounded bg-slate-700" />
        </div>
      </div>
      <span className="absolute bottom-2 right-3 font-mono text-[10px] tracking-widest text-emerald-300/70 uppercase">
        UI · Responsive
      </span>
    </div>
  );
}

export function ProjectCard({
  project,
  onPreview,
  isWide = false,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const visibleStack = project.stack.slice(0, isWide ? 8 : MAX_VISIBLE_STACK);
  const remainingCount = project.stack.length - visibleStack.length;
  const hasLiveUrl = Boolean(project.liveUrl);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 transition-colors duration-300 hover:border-[#00E599]/40 ${
        isWide ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      {/* Mouse spotlight radial layer (GPU, zero React re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(460px circle at var(--mouse-x, 50%) var(--mouse-y, 20%), rgba(0, 229, 153, 0.09), transparent 55%)',
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <CategoryBlueprint category={project.category} isWide={isWide} />

        <div className="mt-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.id.includes('seduc') && (
              <span
                title="SEDUC-PA"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-700/80 bg-white p-0.5"
              >
                <img
                  src={seducLogo}
                  alt="SEDUC-PA"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            <span className="inline-flex items-center rounded-lg border border-[#00E599]/25 bg-[#00E599]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#00E599]">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-300">
                <Award className="h-3 w-3 text-[#00E599]" />
                Destaque
              </span>
            )}

            {hasLiveUrl ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] animate-pulse" />
                Ao vivo
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-400">
                <Lock className="h-3 w-3" />
                Corporativo
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#00E599]">
          {project.name}
        </h3>

        <p className="mt-1.5 text-sm font-medium leading-snug text-slate-200">
          {project.tagline}
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/60 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors group-hover:border-slate-600/80"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
              <span>{tech}</span>
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-400">
              +{remainingCount}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          {hasLiveUrl && (
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#00E599]/40 bg-[#00E599]/15 px-4 py-2.5 text-xs font-bold text-[#00E599] transition-all duration-200 hover:bg-[#00E599] hover:text-[#04120C] focus:outline-none focus:ring-2 focus:ring-[#00E599]/60 cursor-pointer"
            >
              <MonitorPlay className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110" />
              <span>Preview ao vivo</span>
            </button>
          )}

          {!project.isPrivate && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-slate-500 hover:bg-slate-800 hover:text-white ${
                hasLiveUrl ? '' : 'flex-1'
              }`}
            >
              <Github className="h-4 w-4 shrink-0 text-slate-400" />
              <span>Código</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
          ) : (
            <span
              title="Repositório privado"
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800/90 bg-slate-950/60 px-4 py-2.5 font-mono text-[11px] font-medium text-slate-400 ${
                hasLiveUrl ? '' : 'flex-1'
              }`}
            >
              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span>Código privado</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
