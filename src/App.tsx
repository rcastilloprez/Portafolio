import { lazy, Suspense, useMemo, useState } from 'react';
import { useActiveSection } from './hooks/useActiveSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useTheme } from './hooks/useTheme';
import { Navbar, NAV_ITEMS } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { TimelineAndRoadmap } from './components/sections/TimelineAndRoadmap';
import { Contact } from './components/sections/Contact';

const CvModal = lazy(() =>
  import('./components/cv/CvModal').then((module) => ({ default: module.CvModal }))
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [cvOpen, setCvOpen] = useState(false);
  const [cvMounted, setCvMounted] = useState(false);
  useSmoothScroll();

  const openCv = () => {
    setCvMounted(true);
    setCvOpen(true);
  };

  const sectionIds = useMemo(
    () => ['inicio', ...NAV_ITEMS.map((item) => item.id)],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Accessible skip navigation link */}
      <a
        href="#contenido-principal"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-white focus:text-sm focus:font-semibold"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCv={openCv}
      />

      <main id="contenido-principal" className="flex-1">
        <Hero onOpenCv={openCv} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <TimelineAndRoadmap />
        <Contact onOpenCv={openCv} />
      </main>

      <Footer onOpenCv={openCv} />

      {cvMounted && (
        <Suspense fallback={null}>
          <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
