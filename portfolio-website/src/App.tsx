import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ToastProvider } from './components/Toast';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About';
import { Achievements } from './sections/Achievements';
import { CareerGoals } from './sections/CareerGoals';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Footer } from './sections/Footer';
import { GithubSection } from './sections/GithubSection';
import { Hero } from './sections/Hero';
import { Languages } from './sections/Languages';
import { Learning } from './sections/Learning';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 200 : 1000);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!loading) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [loading]);

  return (
    <ToastProvider>
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

      <Background theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Learning />
        <CareerGoals />
        <GithubSection />
        <Languages />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </ToastProvider>
  );
}
