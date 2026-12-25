import { useRef } from 'react';
import { CONTENT } from '../content';
import { DEFAULT_SCRUB, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';
import { LineReveal } from '../motion/primitives';

/**
 * S3 — Greeting on warm ivory with hanging canopy above,
 * flower vines along both edges, parting marigold cutouts,
 * and an overlapping lotus band below.
 */
export function Scene3Greeting() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 35%',
          scrub: DEFAULT_SCRUB,
        },
      });

      tl.fromTo('.s3-marigold-img--left', { x: 64 }, { x: 0, ease: 'sine.inOut', duration: 1 }, 0)
        .fromTo('.s3-marigold-img--right', { x: -64 }, { x: 0, ease: 'sine.inOut', duration: 1 }, 0)
        .fromTo(
          '.s3-decor-lotus',
          { scale: 0.45, opacity: 0.3 },
          { scale: 1, opacity: 0.92, stagger: 0.14, ease: 'power2.out', duration: 0.7 },
          0.08,
        )
        .fromTo('.s3-lotus-band', { y: 18 }, { y: -14, ease: 'none', duration: 1 }, 0);
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="s3-scene melt-both" aria-label="Greeting and Blessings">
      {/* Continuous slim flower vines on both edges */}
      <div className="s3-vine s3-vine--left" aria-hidden="true" />
      <div className="s3-vine s3-vine--right" aria-hidden="true" />

      {/* Decorative opening lotuses along bottom — clipped, behind text, ignore taps */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 1,
        }}
        aria-hidden="true"
      >
        <img
          src="/art/lotus-cutout.webp"
          alt=""
          className="s3-decor-lotus"
          style={{
            position: 'absolute',
            left: '34px',
            bottom: '16%',
            width: '54px',
            height: 'auto',
            transformOrigin: 'bottom center',
          }}
          loading="lazy"
        />
        <img
          src="/art/lotus-cutout.webp"
          alt=""
          className="s3-decor-lotus"
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '14%',
            width: '66px',
            height: 'auto',
            marginLeft: '-33px',
            transformOrigin: 'bottom center',
          }}
          loading="lazy"
        />
        <img
          src="/art/lotus-cutout.webp"
          alt=""
          className="s3-decor-lotus"
          style={{
            position: 'absolute',
            right: '34px',
            bottom: '16%',
            width: '54px',
            height: 'auto',
            transformOrigin: 'bottom center',
          }}
          loading="lazy"
        />
      </div>

      {/* Hanging canopy above */}
      <div className="s3-canopy-wrap" aria-hidden="true">
        <img
          src="/art/hanging-canopy.webp"
          alt=""
          className="s3-canopy-img art-canopy-sway art-canopy-sway--alt"
        />
      </div>

      {/* Real hand-painted marigold strand cutouts parting like a curtain */}
      <img
        src="/assets/cutouts/b1-marigold.webp"
        alt=""
        className="s3-marigold-img s3-marigold-img--left"
        loading="lazy"
        aria-hidden="true"
      />
      <img
        src="/assets/cutouts/b1-marigold.webp"
        alt=""
        className="s3-marigold-img s3-marigold-img--right"
        loading="lazy"
        aria-hidden="true"
      />

      <div className="s3-inner">
        <LineReveal type="lines" className="s3-salutation">
          {CONTENT.greeting.salutation}
        </LineReveal>
        <div className="s3-rule" aria-hidden="true" />
        <LineReveal type="lines" className="s3-blessing" delay={0.1}>
          With the boundless grace of the Almighty and the blessings of our ancestors, our home is filling with marigolds, music and joy. As a daughter of our family begins a new journey, our happiness is incomplete without you. Come, celebrate with us and bless the couple.
        </LineReveal>
        <img
          src="/art/mangal-kalash.webp"
          alt=""
          className="s3-kalash"
          loading="lazy"
          aria-hidden="true"
        />
      </div>

      {/* Lotus band overlapping into the next section so there is no gap */}
      <div className="s3-lotus-wrap" aria-hidden="true">
        <img
          src="/art/floral-band.webp"
          alt=""
          className="s3-lotus-band"
        />
      </div>
    </section>
  );
}
