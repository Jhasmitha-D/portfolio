// Flowing "neon tube" lines: each path is stacked strokes (silver, navy, silver...)
// so it reads as three parallel lines, like 70s disco lettering.
import { forwardRef } from 'react';

const DiscoLines = forwardRef(function DiscoLines({ paths, viewBox = '0 0 1440 900', className = '', bg = 'var(--navy)' }, ref) {
  return (
    <svg ref={ref} className={`disco-lines ${className}`} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => (
        <g key={i} className="disco-path" data-color={i % 3}>
          <path d={d} className="stroke-a" style={{ stroke: `var(--line-${i % 3})`, strokeWidth: 22 }} />
          <path d={d} className="stroke-b" style={{ stroke: bg, strokeWidth: 15 }} />
          <path d={d} className="stroke-c" style={{ stroke: `var(--line-${i % 3})`, strokeWidth: 8 }} />
          <path d={d} className="stroke-d" style={{ stroke: bg, strokeWidth: 2.5 }} />
        </g>
      ))}
    </svg>
  );
});

export default DiscoLines;

// Prepare every stroke for a "draw" animation; returns the elements to tween.
export function prepDraw(svg) {
  const strokes = [...svg.querySelectorAll('path')];
  strokes.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = len;
    p.dataset.len = len;
  });
  return strokes;
}
