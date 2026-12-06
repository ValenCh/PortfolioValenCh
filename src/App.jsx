import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SoundProvider } from './hooks/useSoundEffects';
import { ui } from './data/portfolioData';
import { startSmoothScroll, revealOnScroll, ScrollTrigger } from './lib/motion';
import BackgroundCanvas from './components/ui/BackgroundCanvas';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import CaseStudy from './components/projects/CaseStudy';
import { getProject } from './data/projects';
import { showProjectInCarousel } from './lib/showProject';

const CommandPalette = lazy(() => import('./components/command/CommandPalette'));

function Shell() {
  const { t, language } = useLanguage();
  const [caseSlug, setCaseSlug] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const main = useRef(null);

  const openProject = useCallback((slug) => {
    if (getProject(slug)?.locked) {
      // En desarrollo: sin caso de estudio, se muestra su lámina con el candado.
      setCaseSlug(null);
      showProjectInCarousel(slug);
    } else {
      setCaseSlug(slug);
    }
  }, []);
  const closeProject = useCallback(() => setCaseSlug(null), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // Scroll suave + revelados (solo en el cliente).
  useEffect(() => {
    const stop = startSmoothScroll();
    revealOnScroll(main.current);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      stop();
      window.removeEventListener('load', refresh);
    };
  }, []);

  // El cambio de idioma altera el alto de los textos: recalcula los disparadores.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [language]);

  // Atajo global Ctrl/⌘ + K.
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        {t(ui.skip)}
      </a>
      <BackgroundCanvas />
      <div className="ambient" id="top">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <main id="main" ref={main} tabIndex={-1}>
          <Hero />
          <About onOpenProject={openProject} />
          <Projects onOpenProject={openProject} />
          <Experience onOpenProject={openProject} />
          <Skills onOpenProject={openProject} />
          <Contact />
        </main>
        <Footer />
      </div>

      <CaseStudy slug={caseSlug} onClose={closeProject} onOpenProject={openProject} />

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={closePalette} onOpenProject={openProject} />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SoundProvider>
        <Shell />
      </SoundProvider>
    </LanguageProvider>
  );
}
