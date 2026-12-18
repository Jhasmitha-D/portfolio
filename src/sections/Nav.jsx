import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, scrollToId } from '../lib/motion.jsx';
import { openCv } from '../components/CvModal.jsx';

const links = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const nav = useRef(null);
  const bar = useRef(null);

  useGSAP(() => {
    // Reading-progress bar across the top.
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
    // Hide the nav while scrolling down, show it when scrolling up.
    ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: (self) => nav.current.classList.toggle('nav-hidden', self.direction === 1),
      onLeaveBack: () => nav.current.classList.remove('nav-hidden'),
    });
  });

  return (
    <header ref={nav} className="nav">
      <div ref={bar} className="nav-progress" />
      <button className="nav-mark" onClick={() => scrollToId('top')} aria-label="Back to top">
        JD
      </button>
      <nav className="nav-links">
        {links.map(([id, label]) => (
          <button key={id} onClick={() => scrollToId(id)}>
            {label}
          </button>
        ))}
      </nav>
      <button className="btn btn-small" onClick={openCv}>
          CV
        </button>
    </header>
  );
}
