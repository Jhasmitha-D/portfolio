import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/motion.jsx';
import DiscoLines from '../components/DiscoLines.jsx';
import { featured } from '../data/portfolio.js';

const cardLine = 'M -40 300 C 80 300 120 160 220 170 S 360 330 470 250 S 560 90 660 120';

function Card({ p, i }) {
  return (
    <article className="fcard" style={{ '--accent': p.accent }}>
      <div className="fcard-media">
        {p.video ? (
          <video src={p.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${p.title} demo`} />
        ) : (
          <div className="fcard-art">
            <DiscoLines paths={[cardLine]} viewBox="0 0 620 400" bg="var(--panel)" />
            <span className="fcard-num">{String(i + 1).padStart(2, '0')}</span>
          </div>
        )}
      </div>
      <div className="fcard-body">
        <div className="fcard-top">
          <span className="fcard-index">{String(i + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}</span>
          {p.badge && <span className="badge">{p.badge}</span>}
        </div>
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
          <span className="link link-muted">{p.video ? 'Demo above · no public repo' : 'Private repo'}</span>
        )}
      </div>
    </article>
  );
}

export default function Featured() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and slide the cards sideways.
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // Each card's art drifts a little slower than the card (parallax).
        gsap.utils.toArray('.fcard-media > *').forEach((m) => {
          gsap.fromTo(m, { xPercent: -8 }, {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: m, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          });
        });
        gsap.to('.work-progress-fill', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + distance(), scrub: true },
        });
      });

      // Mobile: cards stack and rise in one by one.
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.fcard').forEach((c) => {
          gsap.from(c, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 85%' } });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="work">
      <div className="work-head">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Featured projects</h2>
        </div>
        <div className="work-progress">
          <div className="work-progress-fill" />
        </div>
      </div>
      <div ref={track} className="work-track">
        {featured.map((p, i) => (
          <Card p={p} i={i} key={p.title} />
        ))}
      </div>
    </section>
  );
}
