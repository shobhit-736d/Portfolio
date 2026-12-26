import { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/navigation/Navbar';
import { About } from './components/sections/About';
import { Background } from './components/sections/Background';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Expertise } from './components/sections/Expertise';
import { Hero } from './components/sections/Hero';
import { Work } from './components/sections/Work';
import { navItems } from './data/personal';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-fg">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only fixed top-3 left-3 z-50 rounded-[2px] bg-accent px-4 py-2 font-mono text-[12px] text-accent-fg focus:not-sr-only"
        >
          Skip to main content
        </a>

        {/* Static ultra-subtle paper grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-30"
        />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Work />
          <Expertise />
          <Background />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
