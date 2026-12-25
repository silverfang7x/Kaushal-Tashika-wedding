import { useRef } from 'react';
import { DEFAULT_SCRUB, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';

const BLOSSOM_STOPS = [0.08, 0.21, 0.34, 0.48, 0.61, 0.74, 0.86, 0.96];

/**
 * Symmetrical floating pietra dura SVG inlay vine overlay for left & right edges.
 * Draws smoothly downward with page scroll (scrub: 0.8); each of the 8 pointed
 * lotus blossoms opens quietly when its scene arrives. Zero layout gutter width.
 */
export function GutterVine({ side = 'left' }: { side?: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  const stemRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (!stemRef.current || !ref.current) return;
      const len = stemRef.current.getTotalLength();

      if (prefersReducedMotion()) {
        gsap.set(stemRef.current, { strokeDasharray: len, strokeDashoffset: 0 });
        gsap.set('.gutter-blossom', { scale: 1, opacity: 1 });
        return;
      }

      gsap.fromTo(
        stemRef.current,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: DEFAULT_SCRUB,
          },
        },
      );

      const blossoms = ref.current.querySelectorAll('.gutter-blossom');
      blossoms.forEach((el, i) => {
        const stop = BLOSSOM_STOPS[i];
        gsap.fromTo(
          el,
          { scale: 0.2, opacity: 0.15 },
          {
            scale: 1,
            opacity: 1,
            ease: 'sine.inOut',
            scrollTrigger: {
              trigger: document.documentElement,
              start: () => `${Math.round(stop * 100 - 4)}% top`,
              end: () => `${Math.round(stop * 100 + 2)}% top`,
              scrub: DEFAULT_SCRUB,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`gutter-vine gutter-vine--${side}`} aria-hidden="true">
      <svg viewBox="0 0 28 800" preserveAspectRatio="none" fill="none">
        <path
          ref={stemRef}
          d="M14 0 C19 60, 9 115, 14 175 C19 235, 9 295, 14 355 C19 415, 9 475, 14 535 C19 595, 9 655, 14 715 C18 755, 12 780, 14 800"
          stroke="#A8843F"
          strokeWidth="1.25"
          strokeOpacity="0.88"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* 8 pointed lotus blossoms aligned along the reserved 28px gutter */}
      {BLOSSOM_STOPS.map((stop, i) => (
        <svg
          key={stop}
          className="gutter-blossom"
          style={{ top: `${stop * 100}%` }}
          viewBox="0 0 18 18"
          fill="none"
        >
          <g transform="translate(9 9)" stroke="#A8843F" strokeWidth="0.75">
            <path d="M0 -6.5 C2.2 -3.4, 2.2 -1, 0 0 C-2.2 -1, -2.2 -3.4, 0 -6.5 Z" fill="#D9929B" fillOpacity="0.58" />
            <path d="M-5.8 -2.2 C-3.2 -2.6, -1.2 -1.2, 0 0 C-1.6 1, -4.2 0.8, -5.8 -2.2 Z" fill="#D9929B" fillOpacity="0.45" />
            <path d="M5.8 -2.2 C3.2 -2.6, 1.2 -1.2, 0 0 C1.6 1, 4.2 0.8, 5.8 -2.2 Z" fill="#D9929B" fillOpacity="0.45" />
            <path d="M-3.8 4.4 C-3 1.8, -1.4 0.5, 0 0 C0.2 1.8, -1.4 4, -3.8 4.4 Z" fill="#A9C4BC" fillOpacity="0.48" />
            <path d="M3.8 4.4 C3 1.8, 1.4 0.5, 0 0 C-0.2 1.8, 1.4 4, 3.8 4.4 Z" fill="#A9C4BC" fillOpacity="0.48" />
            <circle cx="0" cy="0" r="1.2" fill={i % 2 === 0 ? '#A8843F' : '#F7F2E7'} stroke="none" />
          </g>
        </svg>
      ))}
    </div>
  );
}
