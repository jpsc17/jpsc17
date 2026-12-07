import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import projectsData from './data/projects.json';
import { GithubStatsProvider } from './context/GithubStatsContext';
import type { Project } from './types/project';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { GithubMetricsSection } from './components/GithubMetricsSection';
import { AboutStack } from './components/AboutStack';
import { JourneySection } from './components/JourneySection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LivePreviewModal } from './components/LivePreviewModal';

const projects = projectsData as Project[];

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handlePreviewProjectById = (projectId: string) => {
    const found = projects.find((project) => project.id === projectId);
    if (found) {
      setActiveProject(found);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <GithubStatsProvider>
        <div className="relative flex min-h-screen flex-col bg-[#060A14] text-slate-50">
          <AmbientBackground />
          <Navbar />

          <main className="w-full max-w-full flex-1 overflow-x-hidden">
            <Hero />

            <AboutStack />

            <JourneySection onPreviewProjectById={handlePreviewProjectById} />

            <ProjectsSection
              projects={projects}
              onPreviewProject={(project) => setActiveProject(project)}
            />

            <GithubMetricsSection />

            <CertificatesSection />

            <ContactSection />
          </main>

          <Footer />

          <LivePreviewModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </div>
      </GithubStatsProvider>
    </MotionConfig>
  );
}

export default App;
