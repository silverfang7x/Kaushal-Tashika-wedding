import { type ReactNode, useEffect, useRef } from 'react';
import {
  DEFAULT_SCRUB,
  EASE_SETTLE,
  EASE_WATER,
  gsap,
  prefersReducedMotion,
  scrollMotion,
  SplitText,
  useGSAP,
} from './gsapSetup';

/* -------------------------------------------------------------------------
   1. <ParallaxLayer depth>
   GPU transform-only vertical parallax scrubbed smoothly (scrub: 0.8).
   Positive depth drifts slightly slower; negative drifts faster.
   ------------------------------------------------------------------------- */
export function ParallaxLayer({
  depth = 0.2,
  className = '',
  children,
}: {
  depth?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const shift = depth * 120;
      gsap.fromTo(
        ref.current,
        { y: -shift },
        {
          y: shift,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: DEFAULT_SCRUB,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`motion-layer ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
   2. <PinnedScene length>
   Uses CSS `position: sticky` inside a scroll track with a scrubbed
   ScrollTrigger timeline — NEVER ScrollTrigger `pin: true`, so mobile
   viewports never jump during URL-bar resize. Strictly capped <= 1.5 svh.
   ------------------------------------------------------------------------- */
export function PinnedScene({
  length = 1.0,
  className = '',
  ariaLabel,
  children,
}: {
  length?: number;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLElement>(null);
  const clamped = Math.max(0.5, Math.min(1.5, length));

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current || !innerRef.current) return;
      // Scrubbed timeline driven by the sticky track (no DOM reparenting / pin jump)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: DEFAULT_SCRUB,
        },
      });
      tl.fromTo(
        innerRef.current,
        { opacity: 0.96, scale: 0.985 },
        { opacity: 1, scale: 1, ease: EASE_WATER, duration: 1 },
      );
    },
    { scope: trackRef },
  );

  return (
    <div
      ref={trackRef}
      className="pinned-track"
      style={{ height: prefersReducedMotion() ? 'auto' : `${(1 + clamped) * 100}svh` }}
    >
      <section ref={innerRef} className={`pinned-scene ${className}`} aria-label={ariaLabel}>
        {children}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   3. <InkReveal>
   Gradient mask sweeping left-to-right across script or headings.
   Animates ONLY mask-position / -webkit-mask-position (never clips chars).
   ------------------------------------------------------------------------- */
export function InkReveal({
  className = '',
  scrub = false,
  delay = 0,
  children,
}: {
  className?: string;
  scrub?: boolean;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { '--ink-pos': '120%' } as gsap.TweenVars,
        {
          '--ink-pos': '0%',
          duration: scrub ? undefined : 1.25,
          delay: scrub ? 0 : delay,
          ease: scrub ? 'none' : EASE_SETTLE,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 92%',
            end: scrub ? 'top 62%' : undefined,
            scrub: scrub ? DEFAULT_SCRUB : false,
            toggleActions: scrub ? undefined : 'play none none none',
          },
        } as gsap.TweenVars,
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`ink-reveal ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
   4. <LineReveal>
   SplitText strictly by `lines` or `words` — NEVER `chars` so Devanagari
   conjuncts and Imperial Script joins remain 100% intact.
   ------------------------------------------------------------------------- */
export function LineReveal({
  type = 'lines',
  className = '',
  delay = 0,
  children,
}: {
  type?: 'lines' | 'words';
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;

      const split = new SplitText(ref.current, {
        type: type === 'words' ? 'words' : 'lines',
        linesClass: 'split-line',
        wordsClass: 'split-word',
      });

      const targets = type === 'words' ? split.words : split.lines;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay,
          stagger: type === 'words' ? 0.045 : 0.14,
          ease: EASE_SETTLE,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        },
      );

      return () => {
        split.revert();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`line-reveal ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
   5. <DrawPath>
   Animates SVG stroke-dashoffset cleanly (scrubbed or triggered).
   ------------------------------------------------------------------------- */
export function DrawPath({
  d,
  stroke = '#A8843F',
  strokeWidth = 1.25,
  className = '',
  viewBox = '0 0 240 24',
  scrub = true,
}: {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  viewBox?: string;
  scrub?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (!pathRef.current || !svgRef.current) return;
      const len = pathRef.current.getTotalLength();
      if (prefersReducedMotion()) {
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: 0 });
        return;
      }

      gsap.fromTo(
        pathRef.current,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: scrub ? undefined : 1.4,
          ease: scrub ? 'none' : EASE_WATER,
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 94%',
            end: scrub ? 'top 56%' : undefined,
            scrub: scrub ? DEFAULT_SCRUB : false,
            toggleActions: scrub ? undefined : 'play none none none',
          },
        },
      );
    },
    { scope: svgRef },
  );

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path ref={pathRef} d={d} stroke={stroke} strokeWidth={strokeWidth} />
    </svg>
  );
}

/* -------------------------------------------------------------------------
   6. <Swinger>
   Bells and garlands pivot from top centre, reacting to Lenis scroll
   velocity and settling gently with zero bounce. Pauses when off-screen.
   ------------------------------------------------------------------------- */
export function Swinger({
  sensitivity = 0.55,
  maxDeg = 7,
  className = '',
  children,
}: {
  sensitivity?: number;
  maxDeg?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const el = ref.current;
    let active = true;
    let angle = 0;
    let angVel = 0;

    const io = new IntersectionObserver(
      (entries) => {
        active = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 },
    );
    io.observe(el);

    const onTick = () => {
      if (!active || document.hidden) return;
      const targetForce = Math.max(-maxDeg, Math.min(maxDeg, scrollMotion.velocity * sensitivity));
      // Critically damped water-like settle (zero bounce overshoot)
      angVel += (targetForce - angle) * 0.035;
      angVel *= 0.84;
      angle += angVel;
      el.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    };

    gsap.ticker.add(onTick);
    return () => {
      io.disconnect();
      gsap.ticker.remove(onTick);
    };
  }, [sensitivity, maxDeg]);

  return (
    <div ref={ref} className={`swinger ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
   7. <PetalField>
   Lightweight canvas lotus-petal drift (MAX 25 petals).
   Reacts gently to scroll speed; pauses automatically when hidden.
   ------------------------------------------------------------------------- */
interface Petal {
  x: number;
  y: number;
  size: number;
  rot: number;
  spin: number;
  vx: number;
  vy: number;
  phase: number;
  alpha: number;
  tint: string;
}

export function PetalField({
  count = 18,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const capped = Math.min(12, Math.max(1, count));
    const tints = ['#D9929B', '#E7B9C0', '#F7F2E7', '#CFA0A6'];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 390;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const petals: Petal[] = Array.from({ length: capped }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4.5 + Math.random() * 5.5,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.012,
      vx: (Math.random() - 0.5) * 0.28,
      vy: 0.25 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.26 + Math.random() * 0.34,
      tint: tints[i % tints.length],
    }));

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });

    let t = 0;
    const render = () => {
      if (!visible || document.hidden) return;
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      const speedBoost = Math.max(-2.2, Math.min(3.5, scrollMotion.velocity * 0.14));

      for (const p of petals) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.22;
        p.y += p.vy + speedBoost * 0.45;
        p.rot += p.spin + speedBoost * 0.004;

        if (p.y > height + 20) {
          p.y = -18;
          p.x = Math.random() * width;
        } else if (p.y < -22) {
          p.y = height + 16;
        }
        if (p.x > width + 18) p.x = -14;
        if (p.x < -18) p.x = width + 14;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.tint;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.72, -p.size * 0.35, p.size * 0.56, p.size * 0.85, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.56, p.size * 0.85, -p.size * 0.72, -p.size * 0.35, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }
    };

    gsap.ticker.add(render);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      gsap.ticker.remove(render);
    };
  }, [count]);

  return <canvas ref={canvasRef} className={`petal-field ${className}`} aria-hidden="true" />;
}
