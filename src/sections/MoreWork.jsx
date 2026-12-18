import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../lib/motion.jsx';
import { moreProjects } from '../data/portfolio.js';

export default function MoreWork() {
  const root = useRef(null);
  const [tab, setTab] = useState(0);

  // Cards rise in a staggered wave whenever they come into view or the tab changes.
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const cards = root.current.querySelectorAll('.pcard');
      gsap.set(cards, { y: 40, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out', overwrite: true }),
      });
    },
    { scope: root, dependencies: [tab], revertOnUpdate: true }
  );

  const group = moreProjects[tab];

  return (
    <section ref={root} className="section more">
      <p className="eyebrow">More work</p>
      <h2 className="section-title">Everything else I have built</h2>
      <div className="tabs" role="tablist">
        {moreProjects.map((g, i) => (
          <button key={g.group} role="tab" aria-selected={tab === i} className={tab === i ? 'tab active' : 'tab'} onClick={() => setTab(i)}>
            {g.group}
            <span>{g.items.length}</span>
          </button>
        ))}
      </div>
      <div className="pgrid">
        {group.items.map((p) => (
          <article className="pcard" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.link ? (
              <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">
                View code →
              </a>
            ) : (
              <span className="link link-muted">Team project · no public repo</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
