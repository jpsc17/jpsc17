import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, FolderSearch, Search, X } from 'lucide-react';
import type { Project, ProjectCategory } from '../types/project';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  projects: Project[];
  onPreviewProject: (project: Project) => void;
}

type FilterOption = 'Todos' | ProjectCategory;

const CATEGORIES: FilterOption[] = ['Todos', 'Full-Stack', 'Front-end', 'Dados & BI'];
const INITIAL_VISIBLE_PROJECTS = 6;

export function ProjectsSection({ projects, onPreviewProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const orderedProjects = useMemo(() => {
    const featured: Project[] = [];
    const standard: Project[] = [];

    for (const project of projects) {
      if (project.featured) {
        featured.push(project);
      } else {
        standard.push(project);
      }
    }

    return [...featured, ...standard];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      Todos: orderedProjects.length,
      'Full-Stack': 0,
      'Front-end': 0,
      'Dados & BI': 0,
    };

    for (const project of orderedProjects) {
      counts[project.category] += 1;
    }

    return counts;
  }, [orderedProjects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return orderedProjects.filter((project) => {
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
  }, [orderedProjects, selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== 'Todos' || searchQuery.trim().length > 0;
  const visibleProjects =
    isFiltering || showAllProjects
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_VISIBLE_PROJECTS);

  const canExpand = !isFiltering && filteredProjects.length > INITIAL_VISIBLE_PROJECTS;

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSearchQuery('');
    setShowAllProjects(false);
  };

  return (
    <section
      id="projetos"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-[#00E599] uppercase">
              Vitrine Interativa
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projetos em Produção
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Clique na capa ou em <strong className="font-semibold text-slate-200">Preview ao vivo</strong>{' '}
              para inspecionar cada interface em Desktop, Tablet e Mobile sem sair da página.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400">
            Exibindo <span className="font-semibold text-white">{visibleProjects.length}</span> de{' '}
            <span className="font-semibold text-white">{filteredProjects.length}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-800/90 bg-[#0B1221]/80 p-1.5"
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
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    isActive ? 'text-[#04120C]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#00E599]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? 'bg-[#04120C]/15 text-[#04120C]'
                        : 'bg-slate-800/90 text-slate-400'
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
              placeholder="Filtrar por nome ou tecnologia..."
              aria-label="Filtrar projetos por nome ou tecnologia"
              className="w-full rounded-xl border border-slate-800 bg-[#0D1425] py-2.5 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#00E599]/50 focus:outline-none focus:ring-2 focus:ring-[#00E599]/20"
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

        {visibleProjects.length > 0 ? (
          <>
            <motion.div
              id="projects-grid"
              layout
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onPreview={onPreviewProject}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {canExpand && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAllProjects}
                  aria-controls="projects-grid"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0D1425] px-5 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00E599]/45 hover:bg-[#131D35] hover:text-[#00E599] cursor-pointer"
                >
                  {showAllProjects ? (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      <span>Mostrar menos</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      <span>Ver todos os projetos ({filteredProjects.length})</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#0D1425]/60 px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400">
              <FolderSearch className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-slate-200">
              Nenhum projeto encontrado
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-slate-400">
              Não há projetos correspondentes aos filtros atuais. Tente buscar por outra
              tecnologia ou limpar os filtros.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 rounded-xl border border-[#00E599]/35 bg-[#00E599]/15 px-4 py-2 text-xs font-bold text-[#00E599] transition-colors hover:bg-[#00E599]/25 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
