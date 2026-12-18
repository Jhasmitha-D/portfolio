import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      // The silver line grows down the timeline as you scroll.
      gsap.fromTo(
        '.tl-line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 60%', scrub: true } }
      );
      // Each role slides in when the line reaches it.
      gsap.utils.toArray('.tl-item').forEach((item) => {
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 72%' } })
          .from(item.querySelector('.tl-dot'), { scale: 0, duration: 0.4, ease: 'back.out(3)' })
          .from(item.querySelector('.tl-card'), { x: 60, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.1)
          .from(item.querySelectorAll('li'), { opacity: 0, y: 12, stagger: 0.08, duration: 0.5 }, 0.4);
      });
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="section">
      <p className="eyebrow">Experience</p>
      <h2 className="section-title">Where I have worked</h2>
      <div className="tl">
        <div className="tl-line">
          <div className="tl-line-fill" />
        </div>
        {experience.map((job) => (
          <article className="tl-item" key={job.role + job.org}>
            <span className="tl-dot" />
            <div className="tl-card">
              <div className="tl-head">
                <h3>{job.role}</h3>
                <span className="tl-date">{job.date}</span>
              </div>
              <p className="tl-org">{job.org}</p>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
