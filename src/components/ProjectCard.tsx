import { ExternalLink, Github, Lock, MonitorPlay, Star } from 'lucide-react';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  onPreview: (project: Project) => void;
}

const MAX_VISIBLE_STACK = 6;

export function ProjectCard({ project, onPreview }: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, MAX_VISIBLE_STACK);
  const remainingCount = project.stack.length - visibleStack.length;
  const hasLiveUrl = Boolean(project.liveUrl);

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#141D2F]">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
          {project.category}
        </span>

        <div className="flex items-center gap-2">
          {project.featured && (
            <span
              title="Projeto em destaque"
              className="inline-flex items-center gap-1 rounded-md border border-slate-700/70 bg-slate-800/60 px-2 py-0.5 text-[11px] font-medium text-slate-300"
            >
              <Star className="h-3 w-3 text-amber-400" />
              Destaque
            </span>
          )}

          {hasLiveUrl ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Ao vivo
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
              <Lock className="h-3 w-3" />
              Corporativo
            </span>
          )}
        </div>
      </div>

      <h3 className="text-lg font-semibold tracking-tight text-slate-50 transition-colors group-hover:text-emerald-300">
        {project.name}
      </h3>

      <p className="mt-1.5 text-sm font-medium text-slate-300">{project.tagline}</p>

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {visibleStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-700/60 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300"
          >
            {tech}
          </span>
        ))}
        {remainingCount > 0 && (
          <span className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-1 text-xs font-medium text-slate-400">
            +{remainingCount}
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
        {hasLiveUrl && (
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 cursor-pointer"
          >
            <MonitorPlay className="h-4 w-4 shrink-0" />
            <span>Preview ao vivo</span>
          </button>
        )}

        {!project.isPrivate && project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 ${
              hasLiveUrl ? '' : 'flex-1'
            }`}
          >
            <Github className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Código</span>
            <ExternalLink className="h-3 w-3 text-slate-500" />
          </a>
        ) : (
          <span
            title="Repositório privado"
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/40 px-3.5 py-2.5 text-xs font-medium text-slate-400 ${
              hasLiveUrl ? '' : 'flex-1'
            }`}
          >
            <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
            <span>Código privado</span>
          </span>
        )}
      </div>
    </article>
  );
}
