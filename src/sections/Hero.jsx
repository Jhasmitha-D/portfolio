import { useRef } from 'react';
import { gsap, useGSAP, scrollToId, reducedMotion } from '../lib/motion.jsx';
import DiscoLines, { prepDraw } from '../components/DiscoLines.jsx';
import { profile } from '../data/portfolio.js';
import { openCv } from '../components/CvModal.jsx';

const heroPaths = [
  'M -80 760 C 180 760 240 560 420 560 S 620 800 820 690 S 1010 330 1190 380 S 1420 640 1540 470',
  'M -80 820 C 240 830 330 640 520 650 S 760 870 960 770 S 1200 470 1360 520 S 1500 700 1540 640',
  'M 1540 120 C 1300 120 1260 260 1100 250 S 900 60 720 140 S 560 330 420 280',
];

export default function Hero() {
  const root = useRef(null);
  const svg = useRef(null);

  useGSAP(
    () => {
      const letters = root.current.querySelectorAll('.hero-letter');
      if (reducedMotion()) return;
      const strokes = prepDraw(svg.current);

      // Intro: lines draw in, then the name drops in letter by letter.
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .to(strokes, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: { each: 0.02, from: 'start' } })
        .from(letters, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.06 }, 0.4)
        .from('.hero-role, .hero-actions, .hero-hint', { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, 1.1);

      // On scroll: the name spreads apart and fades while the lines drift.
      const out = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      out
        .to('.hero-name', { letterSpacing: '0.12em', opacity: 0, yPercent: -30, ease: 'none' }, 0)
        .to('.hero-role, .hero-actions', { opacity: 0, y: -40, ease: 'none' }, 0)
        .to(svg.current, { yPercent: 18, scale: 1.08, ease: 'none' }, 0);
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="hero">
      <DiscoLines ref={svg} paths={heroPaths} className="hero-lines" />
      <div className="hero-inner">
        <h1 className="hero-name" aria-label={profile.name}>
          {[...profile.name.toUpperCase()].map((ch, i) => (
            <span className="hero-letter-wrap" key={i} aria-hidden="true">
              <span className="hero-letter">{ch === ' ' ? '\u00A0' : ch}</span>
            </span>
          ))}
        </h1>
        <p className="hero-role">{profile.role}</p>
        <div className="hero-actions">
          <button className="btn" onClick={() => scrollToId('work')}>
            See my work
          </button>
          <button className="btn btn-ghost" onClick={openCv}>
          View CV
        </button>
        </div>
      </div>
      <div className="hero-hint" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
