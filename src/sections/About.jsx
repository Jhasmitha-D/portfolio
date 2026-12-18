import { useRef } from 'react';
import { gsap, useGSAP, words, reducedMotion } from '../lib/motion.jsx';
import { profile } from '../data/portfolio.js';

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      // Photo: the arch opens from the bottom up, and the navy tint fades out.
      gsap.timeline({
        scrollTrigger: { trigger: '.about-photo', start: 'top 85%', end: 'top 30%', scrub: 1 },
      })
        .fromTo('.about-photo', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 24px 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 24px 24px)', ease: 'none' })
        .fromTo('.about-photo img', { scale: 1.25, filter: 'grayscale(1)' }, { scale: 1, filter: 'grayscale(0)', ease: 'none' }, 0)
        .fromTo('.about-tint', { opacity: 0.75 }, { opacity: 0, ease: 'none' }, 0);

      // Summary lights up word by word as you scroll.
      gsap.fromTo(
        '.about-text .word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );

      gsap.from('.fact', {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.facts', start: 'top 90%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="section about">
      <p className="eyebrow">About</p>
      <div className="about-grid">
        <div className="about-photo">
          <img src={profile.photo} alt="Jhasmitha D" />
          <div className="about-tint" />
        </div>
        <div>
          <p className="about-text">{words(profile.summary)}</p>
          <ul className="facts">
            {profile.facts.map((f) => (
              <li className="fact" key={f}>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
