// CV preview pop-up: shows the PDF first, with Download and Open buttons.
import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion.jsx';
import { profile } from '../data/portfolio.js';

// Call openCv() from any button to show the pop-up.
export const openCv = () => window.dispatchEvent(new Event('open-cv'));

export default function CvModal() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const backdrop = useRef(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('open-cv', show);
    return () => window.removeEventListener('open-cv', show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('modal-open');
    gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(box.current, { y: 40, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('modal-open');
    };
  }, [open]);

  const close = () => {
    gsap.to(box.current, { y: 30, opacity: 0, duration: 0.25 });
    gsap.to(backdrop.current, { opacity: 0, duration: 0.3, onComplete: () => setOpen(false) });
  };

  if (!open) return null;

  return (
    <div ref={backdrop} className="cv-backdrop" onClick={close} data-lenis-prevent>
      <div ref={box} className="cv-box" role="dialog" aria-modal="true" aria-label="CV preview" onClick={(e) => e.stopPropagation()}>
        <div className="cv-bar">
          <span>Jhasmitha D · CV</span>
          <div className="cv-actions">
            <a className="btn btn-small btn-ghost" href={profile.cv} target="_blank" rel="noopener noreferrer">
              Open
            </a>
            <a className="btn btn-small" href={profile.cv} download="Jhasmitha_D_CV.pdf">
              Download
            </a>
            <button className="cv-close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
        </div>
        <iframe className="cv-frame" src={`${profile.cv}#view=FitH`} title="CV preview" />
      </div>
    </div>
  );
}
