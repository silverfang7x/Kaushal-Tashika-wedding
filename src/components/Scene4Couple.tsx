import { useRef } from 'react';
import { CONTENT } from '../content';
import { EASE_SETTLE, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';

/**
 * Minimalist antique-gold fine-line calligraphic Ganesh Ji ornament
 * placed delicately below each couple's family blocks.
 */
function GaneshMotif() {
  return (
    <div className="s4-ganesh-wrap" aria-hidden="true">
      <span className="s4-ganesh-hairline" />
      <svg
        className="s4-ganesh-svg"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle crown / tilak */}
        <path
          d="M19 11 Q24 5.5 29 11"
          stroke="#A8843F"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="24" cy="9.5" r="1.15" fill="#A8843F" />
        {/* Stylized ears & head brow */}
        <path
          d="M17.5 16.5 C12.5 16 10.5 20.5 12.5 24.5 C14 27.5 17 27.5 19 25"
          stroke="#A8843F"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30.5 16.5 C35.5 16 37.5 20.5 35.5 24.5 C34 27.5 31 27.5 29 25"
          stroke="#A8843F"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Graceful curving trunk */}
        <path
          d="M21 17.5 C24 16 26.5 17.5 26 21 C25.5 25 22 28.5 22.5 33 C23 36.5 27.5 37.5 29.5 34.5 C30.8 32.6 29.8 30 28 30"
          stroke="#A8843F"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tilak dot & serene eyes hint */}
        <path d="M24 13.5 L24 16" stroke="#A8843F" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M18.5 19.8 Q20.2 18.8 21.5 19.8" stroke="#A8843F" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M26.5 19.8 Q27.8 18.8 29.5 19.8" stroke="#A8843F" strokeWidth="1.1" strokeLinecap="round" />
        {/* Delicate lotus base arc */}
        <path
          d="M17 40 Q24 43.5 31 40"
          stroke="#A8843F"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="24" cy="43.5" r="1.1" fill="#A8843F" />
      </svg>
      <span className="s4-ganesh-hairline" />
    </div>
  );
}

/**
 * S4 — Bride & Groom as two stacked 9:16 painted marble garden arches.
 * Clear two-line grandparent & parent blocks, no residence lines, subtle Ganesh Ji motif.
 */
export function Scene4Couple() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current || prefersReducedMotion()) return;

      const panels = rootRef.current.querySelectorAll('.s4-arch-plate');
      panels.forEach((panel) => {
        const lines = panel.querySelectorAll('.s4-reveal-line');
        gsap.fromTo(
          lines,
          { opacity: 0.25, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: EASE_SETTLE,
            scrollTrigger: {
              trigger: panel,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="s4-arches-wrap" aria-label="Bride and Groom">
      {/* Arch 1: Bride */}
      <section className="s4-arch-plate plate-9-16 melt-both" aria-label="Bride">
        <img
          src="/assets/scenes/s4-s5-arch-garden.webp"
          alt=""
          className="plate-img"
          loading="lazy"
        />
        <div className="s4-safe-box">
          <p className="s4-role s4-reveal-line">{CONTENT.bride.label}</p>
          <h2 className="s4-name s4-reveal-line">{CONTENT.bride.name}</h2>

          <div className="s4-family-block s4-reveal-line">
            <p className="s4-relation">Grand Daughter of</p>
            <p className="s4-elders">
              Smt. Mithlesh Sharma &amp;
              <br />
              <span className="s4-nowrap">Late{'\u00A0'}Shri Ramprakash Sharma</span>
            </p>
          </div>

          <div className="s4-family-block s4-reveal-line">
            <p className="s4-relation">Daughter of</p>
            <p className="s4-elders">
              Smt. Rajni Sharma &amp;
              <br />
              <span className="s4-nowrap">Late{'\u00A0'}Shri Ravindra Sharma</span>
            </p>
          </div>

          <div className="s4-reveal-line">
            <GaneshMotif />
          </div>
        </div>
      </section>

      {/* Arch 2: Groom */}
      <section className="s4-arch-plate plate-9-16 melt-both" aria-label="Groom">
        <img
          src="/assets/scenes/s4-s5-arch-garden.webp"
          alt=""
          className="plate-img"
          loading="lazy"
        />
        <div className="s4-safe-box">
          <p className="s4-role s4-reveal-line">{CONTENT.groom.label}</p>
          <h2 className="s4-name s4-reveal-line">{CONTENT.groom.name}</h2>

          <div className="s4-family-block s4-reveal-line">
            <p className="s4-relation">Grand Son of</p>
            <p className="s4-elders">
              Late{'\u00A0'}Smt. Sushila Devi &amp;
              <br />
              <span className="s4-nowrap">Late{'\u00A0'}Shri Kameshwar Prasad Tiwari</span>
            </p>
          </div>

          <div className="s4-family-block s4-reveal-line">
            <p className="s4-relation">Son of</p>
            <p className="s4-elders">
              Smt. Pratibha Tiwari &amp;
              <br />
              <span className="s4-nowrap">Shri Anil Tiwari</span>
            </p>
          </div>

          <div className="s4-reveal-line">
            <GaneshMotif />
          </div>
        </div>
      </section>
    </div>
  );
}
