import { useEffect, useRef } from 'react';
import { CONTENT } from '../content';
import { DEFAULT_SCRUB, EASE_SETTLE, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';

function LotusScrollCue() {
  return (
    <div className="scroll-lotus-cue hero-scroll-cue" aria-label="Scroll down">
      <svg viewBox="0 0 28 24" fill="none" aria-hidden="true">
        <path d="M14 20 C14 14, 10 9, 14 4 C18 9, 14 14, 14 20 Z" stroke="#F7F2E7" strokeWidth="1.1" fill="#D9929B" fillOpacity="0.45" />
        <path d="M14 20 C9 18, 5 13, 6 9 C9 10, 12 14, 14 20 Z" stroke="#F7F2E7" strokeWidth="0.95" fill="#D9929B" fillOpacity="0.28" />
        <path d="M14 20 C19 18, 23 13, 22 9 C19 10, 16 14, 14 20 Z" stroke="#F7F2E7" strokeWidth="0.95" fill="#D9929B" fillOpacity="0.28" />
      </svg>
      <span>{CONTENT.gate.scrollCue}</span>
    </div>
  );
}

/**
 * Tiny painted V-wing bird silhouette crossing right -> left on scroll.
 */
function BirdGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 12" fill="none" className={className} aria-hidden="true">
      <path d="M2 8 Q8 2 14 7 Q20 2 26 8" stroke="#1F4A48" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function Scene1Hero({
  revealed,
  unlocked,
}: {
  revealed: boolean;
  unlocked: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const entryPlayedRef = useRef(false);

  // One-shot entry choreography when S0 reveals the hero (t=2.4s)
  useEffect(() => {
    if (!revealed || entryPlayedRef.current || !titleRef.current) return;
    entryPlayedRef.current = true;

    const v1 = titleRef.current.querySelector('.s1-v1');
    const name1 = titleRef.current.querySelector('.s1-name--first');
    const name2 = titleRef.current.querySelector('.s1-name--second');
    const amp = titleRef.current.querySelector('.s1-amp');
    const glint = titleRef.current.querySelector('.s1-amp-glint');
    const date = titleRef.current.querySelector('.s1-date');

    if (prefersReducedMotion()) {
      gsap.set([v1, name1, name2, amp, date], { opacity: 1, y: 0, '--ink-pos': '0%' } as gsap.TweenVars);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Remove ink-reveal masks after reveal completes so no script stroke is ever clipped
        [name1, name2].forEach((el) => {
          if (!el) return;
          const htmlEl = el as HTMLElement;
          htmlEl.classList.remove('ink-reveal');
          htmlEl.style.maskImage = 'none';
          htmlEl.style.webkitMaskImage = 'none';
          htmlEl.style.opacity = '1';
        });
      },
    });
    tl.fromTo(v1, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1.0, ease: EASE_SETTLE }, 0)
      .fromTo(
        name1,
        { '--ink-pos': '120%', opacity: 0.9 } as gsap.TweenVars,
        { '--ink-pos': '0%', opacity: 1, duration: 1.15, ease: EASE_SETTLE } as gsap.TweenVars,
        0.35,
      )
      .fromTo(
        name2,
        { '--ink-pos': '120%', opacity: 0.9 } as gsap.TweenVars,
        { '--ink-pos': '0%', opacity: 1, duration: 1.15, ease: EASE_SETTLE } as gsap.TweenVars,
        0.72,
      )
      .fromTo(amp, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.7, ease: EASE_SETTLE }, 1.12)
      .fromTo(glint, { opacity: 0, x: -16 }, { opacity: 0.95, x: 18, duration: 0.75, ease: 'sine.inOut' }, 1.2)
      .to(glint, { opacity: 0, duration: 0.35 }, 1.65)
      .fromTo(date, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE_SETTLE }, 1.38);
  }, [revealed]);

  // Scrubbed depth layers & choreography across the sticky 160svh track
  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: DEFAULT_SCRUB,
        },
      });

      // Exact depth travel over scene (0 -> 100%)
      tl.to('.s1-taj', { y: 40, ease: 'none', duration: 1 }, 0)
        .to('.s1-trees', { y: 80, ease: 'none', duration: 1 }, 0)
        .to('.s1-chhatri-wrap', { y: 130, ease: 'none', duration: 1 }, 0)
        .to('.s1-pond', { y: 180, ease: 'none', duration: 1 }, 0)
        .to('.s1-flowers', { y: 260, ease: 'none', duration: 1 }, 0)
        // Mist x2 drifting sideways
        .to('.s1-mist--a', { xPercent: -14, ease: 'none', duration: 1 }, 0)
        .to('.s1-mist--b', { xPercent: 16, ease: 'none', duration: 1 }, 0)
        // 0–40%: birds cross from right to left
        .fromTo('.s1-birds', { x: '36vw', opacity: 0.9 }, { x: '-78vw', opacity: 0, ease: 'none', duration: 0.42 }, 0)
    // 40–75%: names lift gently while staying readable; Taj grows 1 -> 1.12
    .to('.s1-title-block', { y: -28, opacity: 0.92, ease: 'power1.in', duration: 0.35 }, 0.4)
        .to('.s1-taj-img', { scale: 1.12, ease: 'none', duration: 0.35 }, 0.4)
        // 75–100%: gentle mist band rises softly (never blanks text)
        .fromTo(
          '.s1-rising-mist',
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 0.55, ease: 'sine.inOut', duration: 0.25 },
          0.75,
        );
    },
    { scope: trackRef },
  );

  return (
    <div ref={trackRef} className="s1-track" aria-label="Dawn Hero">
      <section className="s1-sticky">
        {/* Depth Layer 1: Distant Taj (40px, grows 1 -> 1.12 at 40-75%) */}
        <div className="s1-layer s1-taj">
          <img
            src="/assets/cutouts/4-distant-taj.webp"
            alt="Distant Taj Mahal softened in morning mist"
            className="s1-taj-img"
            decoding="async"
          />
        </div>

        {/* Depth Layer 2: Two sideways drifting mist ribbons */}
        <div className="s1-layer s1-mist s1-mist--a" aria-hidden="true" />
        <div className="s1-layer s1-mist s1-mist--b" aria-hidden="true" />

        {/* Birds crossing right -> left (0-40%) */}
        <div className="s1-birds" aria-hidden="true">
          <BirdGlyph className="s1-bird s1-bird--1" />
          <BirdGlyph className="s1-bird s1-bird--2" />
          <BirdGlyph className="s1-bird s1-bird--3" />
        </div>

        {/* Depth Layer 3: Far trees band (80px) */}
        <div className="s1-layer s1-trees" aria-hidden="true">
          <img src="/assets/cutouts/5a-far-trees.webp" alt="" decoding="async" />
        </div>

        {/* Depth Layer 4: Reflecting pond (180px) with shimmer, painted swans & floating lotuses */}
        <div className="s1-layer s1-pond" aria-hidden="true">
          <div className="s1-water-shimmer" />
          <div className="s1-swans">
            <img src="/assets/cutouts/b1-swan.webp" alt="" className="hero-swan-img" loading="lazy" />
            <img src="/assets/cutouts/b1-swan.webp" alt="" className="hero-swan-img hero-swan-img--flip" loading="lazy" />
          </div>
          <img src="/art/lotus-cutout.webp" alt="" className="s1-lotus-img s1-lotus-img--l" loading="lazy" />
          <img src="/art/lotus-cutout.webp" alt="" className="s1-lotus-img s1-lotus-img--r" loading="lazy" />
        </div>

        {/* Depth Layer 5: Painted flowering trees & peacocks on BOTH sides (no pavilion) */}
        <div className="s1-layer s1-chhatri-wrap s1-flanks" aria-hidden="true">
          <img src="/art/flowering-tree-cutout.webp" alt="" className="s1-side-tree s1-side-tree--l" loading="lazy" />
          <img src="/art/flowering-tree-cutout.webp" alt="" className="s1-side-tree s1-side-tree--r" loading="lazy" />
          <img src="/art/peacock-cutout.webp" alt="" className="s1-side-peacock s1-side-peacock--l" loading="lazy" />
          <img src="/art/peacock-cutout.webp" alt="" className="s1-side-peacock s1-side-peacock--r" loading="lazy" />
        </div>

        {/* Depth Layer 6: Foreground peonies & jasmine bank (260px) */}
        <div className="s1-layer s1-flowers" aria-hidden="true">
          <img src="/assets/cutouts/5b-garden-bank.webp" alt="" decoding="async" />
        </div>

        {/* Typography Layer — V1, wet-ink names, gold & glint, date */}
        <div ref={titleRef} className="s1-title-block">
          <p className="s1-v1">{CONTENT.verses.v1}</p>

          <div className="s1-names">
            <h1 className="s1-name s1-name--first ink-reveal">{CONTENT.bride.firstName}</h1>
            <span className="s1-amp-wrap" aria-hidden="true">
              <span className="s1-amp">&amp;</span>
              <span className="s1-amp-glint" />
            </span>
            <h1 className="s1-name s1-name--second ink-reveal">{CONTENT.groom.firstName}</h1>
          </div>

          <p className="s1-date">{CONTENT.programme.date}, Agra</p>
        </div>

        {unlocked && <LotusScrollCue />}

        {/* 75–100%: Rising mist band becoming S2 ground */}
        <div className="s1-rising-mist" aria-hidden="true" />
      </section>
    </div>
  );
}
