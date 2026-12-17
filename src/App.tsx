import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import projectsData from './data/projects.json';
import { GithubStatsProvider } from './context/GithubStatsContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import type { Project } from './types/project';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticMarquee } from './components/KineticMarquee';
import { ScrollFrameSequence } from './components/ScrollFrameSequence';
import { JourneySection } from './components/JourneySection';
import { AiAssistantSection } from './components/AiAssistantSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsCertificatesSection } from './components/SkillsCertificatesSection';
import { AboutSection } from './components/AboutSection';
import { TelemetryMilestonesSection } from './components/TelemetryMilestonesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LivePreviewModal } from './components/LivePreviewModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollReveal } from './components/ScrollReveal';

const projects = projectsData as Project[];

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const handleOpenProject = useCallback((project: Project) => {
    if (project.liveUrl) {
      setActiveProject(project);
    } else {
      setCaseStudyProject(project);
    }
  }, []);

  const handlePreviewProjectById = useCallback(
    (projectId: string) => {
      const found = projects.find((project) => project.id === projectId);
      if (found) {
        handleOpenProject(found);
      }
    },
    [handleOpenProject],
  );

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <GithubStatsProvider>
            <div className="bg-tech-grid relative flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
              <div
                aria-hidden="true"
                className="bg-editorial-noise pointer-events-none fixed inset-0 z-0"
              />
              <ScrollProgressBar />
              <Navbar onOpenCommandPalette={() => setIsCommandOpen(true)} />

              <main className="relative z-10 w-full max-w-full flex-1 overflow-x-clip">
                <Hero />
                <KineticMarquee />
                <ScrollFrameSequence />

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <AboutSection />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <JourneySection onPreviewProjectById={handlePreviewProjectById} />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <AiAssistantSection />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <ProjectsSection
                    projects={projects}
                    onPreviewProject={(project) => setActiveProject(project)}
                    onViewArchitecture={(project) => setCaseStudyProject(project)}
                  />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <SkillsCertificatesSection />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <TelemetryMilestonesSection />
                </ScrollReveal>

                <ScrollReveal amount="some" y={24} useClip={false}>
                  <ContactSection />
                </ScrollReveal>
              </main>

              <Footer />

              <LivePreviewModal
                project={activeProject}
                onClose={() => setActiveProject(null)}
              />

              <CaseStudyModal
                project={caseStudyProject}
                onClose={() => setCaseStudyProject(null)}
              />

              <CommandPalette
                isOpen={isCommandOpen}
                onClose={() => setIsCommandOpen(false)}
                projects={projects}
                onSelectProject={handleOpenProject}
                onNotify={showToast}
              />

              {toastMessage && (
                <div
                  role="status"
                  className="fixed right-5 bottom-5 z-50 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--ink-primary)] px-4 py-2 font-mono text-xs text-[var(--bg-surface)]"
                >
                  {toastMessage}
                </div>
              )}
            </div>
          </GithubStatsProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
