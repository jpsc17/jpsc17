import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../i18n/translations';
import type { Project, ProjectCategory } from '../types/project';
import { KineticSectionTitle } from './KineticSectionTitle';
import { ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';

interface ProjectsSectionProps {
  projects: Project[];
  onPreviewProject: (project: Project) => void;
  onViewArchitecture: (project: Project) => void;
}

type FilterOption = 'Todos' | ProjectCategory;

const CATEGORIES: FilterOption[] = ['Todos', 'Full-Stack', 'Front-end', 'Dados & BI'];
const INITIAL_VISIBLE_PROJECTS = 6;

export function ProjectsSection({
  projects,
  onPreviewProject,
  onViewArchitecture,
}: ProjectsSectionProps) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].projects;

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
      className="relative z-10 scroll-mt-20 overflow-x-clip border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <KineticSectionTitle text={lang === 'en' ? 'PROJECTS' : 'PROJETOS'} direction={-1} />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end" useClip={false}>
          <div className="flex max-w-xl flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
              {lang === 'en' ? '// FEATURED PROJECTS' : '// PROJETOS EM DESTAQUE'}
            </span>
            <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
              {copy.heading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-3 md:w-auto md:items-end">
            <div
              role="tablist"
              aria-label={copy.heading}
              className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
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
                    className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-[2px] px-3 py-1.5 font-mono text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--bg-surface)]'
                        : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'projects-filter-pill'}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 z-0 rounded-[2px] bg-[var(--ink-primary)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{copy.categories[category]}</span>
                    <span className="relative z-10 opacity-75 tabular-nums">
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-4 md:justify-end">
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  aria-label={copy.searchAriaLabel}
                  className="w-full rounded-none border-0 border-b border-[var(--border-hairline)] bg-transparent py-1.5 pl-5 pr-6 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={copy.clearSearchAria}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                {`${copy.showingPrefix} ${visibleProjects.length} ${copy.showingMiddle} ${filteredProjects.length}`}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {visibleProjects.length > 0 ? (
          <>
            <motion.div
              id="projects-grid"
              layout
              className="grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onPreview={onPreviewProject}
                    onViewArchitecture={onViewArchitecture}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {canExpand && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  aria-expanded={showAllProjects}
                  aria-controls="projects-grid"
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-hairline)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-container)] cursor-pointer"
                >
                  {showAllProjects ? (
                    <>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.showLess}</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      <span>{`${copy.showAllPrefix} (${filteredProjects.length})`}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-start gap-3 border-y border-[var(--border-hairline)] py-10">
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {copy.emptyTitle}
            </h3>
            <p className="max-w-md text-sm text-[var(--ink-secondary)]">{copy.emptyDescription}</p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="rounded-[2px] border border-[var(--border-hairline)] px-4 py-2 font-mono text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--bg-surface-container)] cursor-pointer"
            >
              {copy.clearFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
