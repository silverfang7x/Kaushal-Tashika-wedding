import { useRef } from 'react';
import { CONTENT } from '../content';
import { DEFAULT_SCRUB, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '../motion/gsapSetup';

type ProgrammeEvent = {
  title: string;
  date?: string;
  time: string;
};

const MEDALLIONS = [
  '/art/medallion-feast.webp',
  '/art/medallion-baraat.webp',
  '/art/medallion-vidaai.webp',
];

/**
 * S7 — Auspicious Programme (Monday, 18 January 2027)
 * One screen (min-height 100svh): heading row + 3 equal rows for Baraat,
 * Wedding Feast, and Vidaai with painted medallions, joined by a flowering
 * SVG vine strictly inside its left column that draws on scroll and blooms.
 */
export function Scene7Programme({ onVolumeChange }: { onVolumeChange: (v: number, s?: number) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const vinePathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !vinePathRef.current) return;
      const pathLen = vinePathRef.current.getTotalLength();

      if (prefersReducedMotion()) {
        gsap.set(vinePathRef.current, { strokeDasharray: pathLen, strokeDashoffset: 0 });
        gsap.set('.s7-vine-bloom', { scale: 1, opacity: 1 });
        return;
      }

      gsap.set(vinePathRef.current, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
      gsap.set('.s7-vine-bloom', { scale: 0.25, opacity: 0.2 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.s7-timeline',
          start: 'top 86%',
          end: 'bottom 58%',
          scrub: DEFAULT_SCRUB,
        },
      });

      tl.to(vinePathRef.current, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        .to('.s7-vine-bloom--0', { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.22 }, 0.14)
        .to('.s7-vine-bloom--1', { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.22 }, 0.48)
        .to('.s7-vine-bloom--2', { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.22 }, 0.8);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'center 60%',
        end: 'bottom 20%',
        onEnter: () => onVolumeChange(0.25, 1.8),
        onLeaveBack: () => onVolumeChange(0.35, 1.4),
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="s7-one-screen melt-both" aria-label="Wedding Programme">
      {/* Painted inlaid marble floral frame background */}
      <img
        src="/assets/scenes/s6-marble-inlay.webp"
        alt=""
        className="s7-bg-frame"
        loading="lazy"
        aria-hidden="true"
      />

      <div className="s7-grid">
        <header className="s7-head">
          <p className="s7-date">{CONTENT.programme.heading}</p>
        </header>

        <div className="s7-timeline">
          <div className="s7-vine-col" aria-hidden="true">
            <svg
              className="s7-vine-svg"
              viewBox="0 0 28 360"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                ref={vinePathRef}
                d="M14 0 C22 50, 6 95, 14 145 C22 195, 6 245, 14 295 C19 325, 12 345, 14 360"
                stroke="#A8843F"
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {(CONTENT.programme.events as readonly ProgrammeEvent[]).map((ev, i) => {
            const label =
              ev.title === 'Wedding Feast (Preetibhoj)' ? 'Wedding Lunch' : ev.title;
            return (
              <article key={ev.title} className="s7-event-row">
                <div className="s7-node-col" aria-hidden="true">
                  <span className={`s7-vine-bloom s7-vine-bloom--${i}`}>
                    <img src="/art/lotus-cutout.webp" alt="" loading="lazy" />
                  </span>
                </div>

                <div className="s7-medallion-wrap">
                  <img
                    src={MEDALLIONS[i]}
                    alt={label}
                    className="s7-medallion-img"
                    loading="lazy"
                  />
                </div>

                <div className="s7-event-copy">
                  {ev.date && <p className="s7-event-date">{ev.date}</p>}
                  <p className="s7-event-time">{ev.time}</p>
                  <h2 className="s7-event-title">{label}</h2>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
