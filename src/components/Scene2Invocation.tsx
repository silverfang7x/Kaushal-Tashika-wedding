import { useRef } from 'react';
import { DEFAULT_SCRUB, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';

/**
 * S2 — Sanskrit Invocation reusing the ornate carved-marble, rose-and-lotus
 * daytime pavilion arch background from the deleted Family slide.
 * Verse sits centred inside the cream inner arch panel with generous clearance.
 */
export function Scene2Invocation() {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 82%',
          end: 'bottom 35%',
          scrub: DEFAULT_SCRUB,
        },
      });

      tl.fromTo(
        '.s2-painted-bg',
        { scale: 1.04 },
        { scale: 1, ease: 'none', duration: 1 },
        0,
      )
        .fromTo(
          '.s2-verse-line--1',
          { opacity: 0.35, y: 6 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.18 },
          0.1,
        )
        .fromTo(
          '.s2-verse-line--2',
          { opacity: 0.35, y: 6 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.18 },
          0.24,
        );
    },
    { scope: trackRef },
  );

  return (
    <div ref={trackRef} className="s2-track melt-both" aria-label="Sanskrit Invocation">
      <section className="s2-pavilion-scene plate-9-16">
        <img
          src="/art/day-pavilion-arch.webp"
          alt=""
          className="plate-img s2-painted-bg"
          aria-hidden="true"
        />

        <div className="s2-pavilion-safe">
          <img
            src="/art/ganesha-motif.webp"
            alt=""
            className="s2-ganesha"
            loading="lazy"
            aria-hidden="true"
          />
          <div className="s2-verse-row">
            <p className="s2-verse-line s2-verse-line--1">
              मंगलम् भगवान विष्णुः
              <br />
              मंगलम् गरुडध्वजः।
            </p>
          </div>
          <div className="s2-verse-row">
            <p className="s2-verse-line s2-verse-line--2">
              मंगलम् पुण्डरीकाक्षः
              <br />
              मंगलाय तनो हरिः॥
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
