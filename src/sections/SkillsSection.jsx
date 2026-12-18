import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.jsx';
import { skills, achievements } from '../data/portfolio.js';

export default function SkillsSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray('.skill-group').forEach((g) => {
        gsap.timeline({ scrollTrigger: { trigger: g, start: 'top 88%' } })
          .from(g.querySelector('h3'), { x: -30, opacity: 0, duration: 0.6, ease: 'power3.out' })
          .from(g.querySelectorAll('.chip'), { y: 18, opacity: 0, scale: 0.9, stagger: 0.035, duration: 0.45, ease: 'back.out(2)' }, 0.1);
      });
      gsap.from('.ach li', {
        x: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ach', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} className="section">
      <p className="eyebrow">Skills</p>
      <h2 className="section-title">What I work with</h2>
      <div className="skills">
        {skills.map((s) => (
          <div className="skill-group" key={s.group}>
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((it) => (
                <li className="chip" key={it}>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="section-title section-title-sm">Certifications and achievements</h2>
      <ul className="ach">
        {achievements.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}
