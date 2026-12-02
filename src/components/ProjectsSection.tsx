import { useMemo, useState } from 'react';
import { FolderSearch, Search, X } from 'lucide-react';
import type { Project, ProjectCategory } from '../types/project';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  projects: Project[];
  onPreviewProject: (project: Project) => void;
}

type FilterOption = 'Todos' | ProjectCategory;

const CATEGORIES: FilterOption[] = ['Todos', 'Full-Stack', 'Front-end', 'Dados & BI'];

export function ProjectsSection({ projects, onPreviewProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      Todos: projects.length,
      'Full-Stack': 0,
      'Front-end': 0,
      'Dados & BI': 0,
    };

    for (const project of projects) {
      counts[project.category] += 1;
    }

    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Todos' || project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        project.name,
        project.tagline,
        project.description,
        project.category,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [projects, selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSearchQuery('');
  };

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Vitrine Interativa
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Projetos em Produção
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Clique em <strong className="font-medium text-slate-200">Preview ao vivo</strong> para
            testar as aplicações diretamente na página em Desktop, Tablet e Mobile.
          </p>
        </div>

        <p className="text-xs font-medium text-slate-400">
          Exibindo <span className="text-slate-100">{filteredProjects.length}</span> de{' '}
          <span className="text-slate-100">{projects.length}</span> projetos
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                  isActive
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-800 bg-[#111827] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar por nome ou tecnologia..."
            aria-label="Buscar projetos por nome ou tecnologia"
            className="w-full rounded-xl border border-slate-800 bg-[#111827] py-2.5 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPreview={onPreviewProject}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#111827]/60 px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400">
            <FolderSearch className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-200">
            Nenhum projeto encontrado
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-400">
            Não há projetos correspondentes aos filtros atuais. Tente buscar por outra
            tecnologia ou limpar os filtros.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </section>
  );
}
