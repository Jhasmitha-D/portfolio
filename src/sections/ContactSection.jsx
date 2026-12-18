import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.jsx';
import DiscoLines, { prepDraw } from '../components/DiscoLines.jsx';
import { contact } from '../data/portfolio.js';
import { openCv } from '../components/CvModal.jsx';

// Lines sweep in from both sides and meet behind the heading.
const contactPaths = [
  'M -80 160 C 200 160 300 60 520 70 S 640 170 720 110',
  'M 1520 160 C 1240 160 1140 60 920 70 S 800 170 720 110',
  'M -80 860 C 300 870 420 760 720 760 S 1140 870 1520 860',
];

export default function ContactSection() {
  const root = useRef(null);
  const svg = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const strokes = prepDraw(svg.current);
      gsap.to(strokes, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 10%', scrub: 1 },
      });
      gsap.from('.contact-title .word-in', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.contact-title', start: 'top 80%' },
      });
      gsap.from('.contact-list li', {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-list', start: 'top 90%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="contact">
      <DiscoLines ref={svg} paths={contactPaths} className="contact-lines" />
      <div className="contact-inner">
        <p className="eyebrow">Contact</p>
        <h2 className="contact-title">
          {["Let's", 'build', 'something'].map((w) => (
            <span className="word-mask" key={w}>
              <span className="word-in">{w}</span>
            </span>
          ))}
        </h2>
        <p className="contact-sub">Open to internships and graduate roles in AI, automation and full-stack development.</p>
        <ul className="contact-list">
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          {contact.github.map((g) => (
            <li key={g.url}>
              <a href={g.url} target="_blank" rel="noopener noreferrer">
                {g.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="btn" onClick={openCv}>
          View CV
        </button>
      </div>
      <footer className="footer">© {new Date().getFullYear()} Jhasmitha D · CSE, Rajalakshmi Engineering College</footer>
    </section>
  );
}
