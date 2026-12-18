// src/App.jsx — single scrolling page with GSAP + Lenis animations.
import { useEffect } from 'react';
import { startSmoothScroll, ScrollTrigger } from './lib/motion.jsx';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Featured from './sections/Featured.jsx';
import MoreWork from './sections/MoreWork.jsx';
import SkillsSection from './sections/SkillsSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import CvModal from './components/CvModal.jsx';
import './styles/site.css';

function App() {
  useEffect(() => {
    const stop = startSmoothScroll();
    // Recalculate trigger positions once fonts and images have loaded.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener('load', refresh);
      stop();
    };
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Featured />
        <MoreWork />
        <SkillsSection />
        <ContactSection />
      </main>
      <CvModal />
    </>
  );
}

export default App;
