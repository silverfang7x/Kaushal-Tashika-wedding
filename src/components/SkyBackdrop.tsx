import { useRef } from 'react';
import { DEFAULT_SCRUB, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';

/**
 * Fixed four-sky backdrop inside the phone column.
 * GPU-composited opacity crossfade tied directly to `[data-sky]` scene anchors
 * so Dawn -> Gold -> Dusk -> Moonlight ALWAYS stays in lockstep with text contrast
 * regardless of phone height or newly added scenes.
 */
export function SkyBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rootRef.current) return;
      const gold = rootRef.current.querySelector('.sky-layer--gold');
      const dusk = rootRef.current.querySelector('.sky-layer--dusk');
      const moon = rootRef.current.querySelector('.sky-layer--moonlight');

      const goldAnchor = document.querySelector('[data-sky="gold"]');
      const duskAnchor = document.querySelector('[data-sky="dusk"]');
      const moonAnchor = document.querySelector('[data-sky="moonlight"]');

      if (goldAnchor && gold) {
        gsap.to(gold, {
          opacity: 1,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: goldAnchor,
            start: 'top 90%',
            end: 'top 20%',
            scrub: DEFAULT_SCRUB,
          },
        });
      }

      if (duskAnchor && dusk) {
        gsap.to(dusk, {
          opacity: 1,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: duskAnchor,
            start: 'top 90%',
            end: 'top 20%',
            scrub: DEFAULT_SCRUB,
          },
        });
      }

      if (moonAnchor && moon) {
        gsap.to(moon, {
          opacity: 1,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: moonAnchor,
            start: 'top 90%',
            end: 'top 25%',
            scrub: DEFAULT_SCRUB,
          },
        });
      }
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="sky-backdrop" aria-hidden="true">
      <div className="sky-layer sky-layer--dawn" />
      <div className="sky-layer sky-layer--gold" />
      <div className="sky-layer sky-layer--dusk" />
      <div className="sky-layer sky-layer--moonlight" />
    </div>
  );
}
