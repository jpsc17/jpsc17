import { useState } from 'react';
import projectsData from './data/projects.json';
import type { Project } from './types/project';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutStack } from './components/AboutStack';
import { Footer } from './components/Footer';
import { LivePreviewModal } from './components/LivePreviewModal';

const projects = projectsData as Project[];

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const liveProjectsCount = projects.filter((project) => Boolean(project.liveUrl)).length;
  const categoriesCount = new Set(projects.map((project) => project.category)).size;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-50">
      <Navbar />

      <main className="flex-1">
        <Hero
          totalProjects={projects.length}
          liveProjectsCount={liveProjectsCount}
          categoriesCount={categoriesCount}
        />

        <ProjectsSection
          projects={projects}
          onPreviewProject={(project) => setActiveProject(project)}
        />

        <AboutStack />
      </main>

      <Footer />

      <LivePreviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

export default App;
