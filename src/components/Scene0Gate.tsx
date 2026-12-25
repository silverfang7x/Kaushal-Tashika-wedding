import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../content';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../motion/gsapSetup';

const PRELOAD_URLS = [
  '/assets/cutouts/1-left-door.webp',
  '/assets/cutouts/2-right-door-mirror.webp',
  '/assets/cutouts/4-distant-taj.webp',
  '/assets/cutouts/5a-far-trees.webp',
  '/assets/cutouts/5b-garden-bank.webp',
  '/assets/hero-garden.jpg',
];

function decodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => { }).finally(resolve);
      } else {
        resolve();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => { }).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
  });
}

function BrassBell({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 78" fill="none" aria-hidden="true">
      {/* Fine chain */}
      <line x1="20" y1="0" x2="20" y2="28" stroke="#A8843F" strokeWidth="1.2" />
      <circle cx="20" cy="10" r="1.5" stroke="#A8843F" strokeWidth="0.9" fill="#F7F2E7" />
      <circle cx="20" cy="20" r="1.5" stroke="#A8843F" strokeWidth="0.9" fill="#F7F2E7" />
      {/* Bell crown loop */}
      <path d="M16 32 C16 26, 24 26, 24 32" stroke="#8C6B2C" strokeWidth="1.4" />
      {/* Bell body */}
      <path
        d="M20 31 C13 31, 10 38, 9 48 C8 54, 5 57, 4 59 L36 59 C35 57, 32 54, 31 48 C30 38, 27 31, 20 31 Z"
        fill="url(#bellGoldGrad)"
        stroke="#7D5E23"
        strokeWidth="0.9"
      />
      {/* Engraved floral band */}
      <line x1="8" y1="51" x2="32" y2="51" stroke="#6E521C" strokeWidth="0.8" />
      <line x1="6.5" y1="55" x2="33.5" y2="55" stroke="#6E521C" strokeWidth="0.7" strokeDasharray="2 2" />
      {/* Clapper */}
      <circle cx="20" cy="61.5" r="2.6" fill="#8C6B2C" />
      <defs>
        <linearGradient id="bellGoldGrad" x1="6" y1="31" x2="34" y2="59" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFC281" />
          <stop offset="38%" stopColor="#A8843F" />
          <stop offset="75%" stopColor="#C9A863" />
          <stop offset="100%" stopColor="#7C5D22" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function HangingJasmine() {
  return (
    <svg className="gate-jasmine" viewBox="0 0 390 88" fill="none" aria-hidden="true">
      {/* Main draped stem */}
      <path
        d="M0 10 Q98 48 195 22 Q292 48 390 10"
        stroke="#7A9A8F"
        strokeWidth="1.2"
      />
      {/* Hanging vertical tips */}
      {[28, 62, 102, 148, 242, 288, 328, 362].map((x, i) => {
        const len = 34 + ((i * 17) % 34);
        const startY = i === 0 || i === 7 ? 16 : i === 3 || i === 4 ? 26 : 30;
        return (
          <g key={x}>
            <line x1={x} y1={startY} x2={x} y2={startY + len} stroke="#7A9A8F" strokeWidth="0.85" />
            <circle cx={x} cy={startY + len * 0.4} r="3" fill="#F7F2E7" stroke="#A9C4BC" strokeWidth="0.6" />
            <circle cx={x} cy={startY + len * 0.72} r="3.4" fill="#F7F2E7" stroke="#A9C4BC" strokeWidth="0.6" />
            <path
              d={`M${x} ${startY + len - 2} C${x + 2.5} ${startY + len + 4}, ${x - 2.5} ${startY + len + 4}, ${x} ${startY + len + 8} Z`}
              fill="#D9929B"
              fillOpacity="0.8"
            />
          </g>
        );
      })}
      {/* Tiny jasmine blooms along the drape */}
      {[20, 48, 76, 112, 142, 168, 222, 248, 278, 314, 342, 370].map((x, i) => {
        const t = x / 390;
        const y = t < 0.5
          ? 10 + Math.sin(t * Math.PI * 2) * 20
          : 10 + Math.sin((1 - t) * Math.PI * 2) * 20;
        return (
          <g key={`b-${x}`} transform={`translate(${x} ${y + 4})`}>
            <circle r={i % 2 === 0 ? 4.2 : 3.4} fill="#F7F2E7" stroke="#A9C4BC" strokeWidth="0.6" />
            <circle r="1.2" fill="#A8843F" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 20-petal outward burst triggered at t=1.2s as the doors open.
 */
function runPetalBurst(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const w = rect.width || 390;
  const h = rect.height || 844;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = w / 2;
  const cy = h * 0.48;
  const tints = ['#D9929B', '#ECC3C8', '#F7F2E7', '#CFA0A6'];

  const petals = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const speed = 2.6 + Math.random() * 4.2;
    return {
      x: cx + (Math.random() - 0.5) * 28,
      y: cy + (Math.random() - 0.5) * 60,
      vx: Math.cos(angle) * speed * 0.9,
      vy: Math.sin(angle) * speed - 0.6,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.08,
      alpha: 0.95,
      tint: tints[i % tints.length],
    };
  });

  let frame = 0;
  const maxFrames = 95;
  const draw = () => {
    frame += 1;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.size *= 1.012; // gently moving toward viewer
      p.rot += p.spin;
      p.alpha = Math.max(0, 1 - frame / maxFrames);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.tint;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.35, p.size * 0.55, p.size * 0.85, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.55, p.size * 0.85, -p.size * 0.7, -p.size * 0.35, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }
    if (frame < maxFrames) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  };
  requestAnimationFrame(draw);
}

export function Scene0Gate({
  onTapStartAudio,
  onHeroReveal,
  onUnlocked,
}: {
  onTapStartAudio: () => void;
  onHeroReveal: () => void;
  onUnlocked: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadeRef = useRef<HTMLDivElement>(null);
  const rightShadeRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const bellLRef = useRef<HTMLDivElement>(null);
  const bellRRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const medallionRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement>(null);
  const idleTweensRef = useRef<gsap.core.Tween[]>([]);

  // Preload & decode all gate + hero art before dismissing blossom loader
  useEffect(() => {
    let cancelled = false;
    Promise.all(PRELOAD_URLS.map(decodeImage)).then(() => {
      if (!cancelled) {
        setReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lock body scroll while gate is active
  useEffect(() => {
    if (gone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [gone]);

  // Idle animations (bells sway 2deg offset, medallion breathes 2%, sheen every 7s)
  useEffect(() => {
    if (!ready || opening || gone || prefersReducedMotion()) return;

    const tweens: gsap.core.Tween[] = [];
    if (bellLRef.current) {
      tweens.push(
        gsap.to(bellLRef.current, {
          rotation: 2,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }),
      );
    }
    if (bellRRef.current) {
      tweens.push(
        gsap.fromTo(
          bellRRef.current,
          { rotation: 2 },
          {
            rotation: -2,
            duration: 2.9,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        ),
      );
    }
    if (medallionRef.current) {
      tweens.push(
        gsap.to(medallionRef.current, {
          scale: 1.02,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }),
      );
    }

    idleTweensRef.current = tweens;
    return () => {
      tweens.forEach((t) => t.kill());
      idleTweensRef.current = [];
    };
  }, [ready, opening, gone]);

  const handleOpen = () => {
    if (!ready || opening || gone) return;

    // 1. Start audio SYNCHRONOUSLY inside tap handler — NO await before play/resume!
    onTapStartAudio();
    setOpening(true);

    // Stop idle loops
    idleTweensRef.current.forEach((t) => t.kill());
    idleTweensRef.current = [];

    // Reduced motion: complete immediately
    if (prefersReducedMotion()) {
      onHeroReveal();
      setGone(true);
      document.body.style.overflow = '';
      ScrollTrigger.refresh();
      onUnlocked();
      return;
    }

    // 2. Single 3.2s GSAP choreography timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        document.body.style.overflow = '';
        ScrollTrigger.refresh();
        onUnlocked();
      },
    });

    // 0.0s — Medallion presses in & gold light ring ripples outward
    tl.to(
      medallionRef.current,
      { scale: 0.94, opacity: 0.85, duration: 0.25, ease: 'power2.out' },
      0.0,
    );
    tl.fromTo(
      rippleRef.current,
      { scale: 0.9, opacity: 0.95 },
      { scale: 2.8, opacity: 0, duration: 1.15, ease: 'power2.out' },
      0.0,
    );
    tl.to(medallionRef.current, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.35);

    // 0.2s — Bells swing hard
    tl.to(bellLRef.current, { rotation: -18, duration: 0.35, ease: 'power2.out' }, 0.2)
      .to(bellLRef.current, { rotation: 10, duration: 0.55, ease: 'sine.inOut' }, 0.55)
      .to(bellLRef.current, { rotation: 0, duration: 0.7, ease: 'sine.inOut' }, 1.1);

    tl.to(bellRRef.current, { rotation: 18, duration: 0.35, ease: 'power2.out' }, 0.2)
      .to(bellRRef.current, { rotation: -10, duration: 0.55, ease: 'sine.inOut' }, 0.55)
      .to(bellRRef.current, { rotation: 0, duration: 0.7, ease: 'sine.inOut' }, 1.1);

    // 0.4s — Line of dawn light blooms along door seam
    tl.fromTo(
      seamRef.current,
      { opacity: 0, scaleX: 0.4 },
      { opacity: 1, scaleX: 1.6, duration: 0.45, ease: 'power2.out' },
      0.4,
    );

    // 0.7s — Both doors swing open in 3D (~100deg, expo.inOut, 1.6s), shading darkens
    tl.to(
      leftDoorRef.current,
      { rotationY: -102, duration: 1.6, ease: 'expo.inOut' },
      0.7,
    );
    tl.to(
      rightDoorRef.current,
      { rotationY: 102, duration: 1.6, ease: 'expo.inOut' },
      0.7,
    );
    tl.to([leftShadeRef.current, rightShadeRef.current], { opacity: 0.58, duration: 1.4, ease: 'power2.out' }, 0.75);
    tl.to(seamRef.current, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.95);

    // 1.2s — Light floods out, 20 petals burst toward viewer
    tl.fromTo(
      floodRef.current,
      { opacity: 0 },
      { opacity: 0.88, duration: 0.7, ease: 'sine.inOut' },
      1.2,
    );
    tl.call(() => {
      if (burstCanvasRef.current) {
        runPetalBurst(burstCanvasRef.current);
      }
    }, [], 1.2);
    tl.to(floodRef.current, { opacity: 0, duration: 1.0, ease: 'power2.out' }, 1.9);

    // 1.6s — Camera moves through the arch (scale 1 -> 1.85, passes off screen)
    tl.to(
      archRef.current,
      { scale: 1.88, opacity: 0, duration: 1.3, ease: 'expo.inOut' },
      1.6,
    );

    // 2.4s — Hero sky & Taj settle in
    tl.call(() => {
      onHeroReveal();
    }, [], 2.4);

    // 2.8 -> 3.2s — Final overlay fade to clear
    tl.to(rootRef.current, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 2.75);
  };

  if (gone) return null;

  return (
    <div ref={rootRef} className="gate-overlay" aria-label="Opening wedding gate">
      {/* Whole screen is ONE accessible button */}
      <button
        type="button"
        className="gate-hitarea"
        onClick={handleOpen}
        disabled={!ready || opening}
        aria-label={`${CONTENT.gate.coupleNames} — ${CONTENT.gate.tapPrompt}`}
      >
        {/* LAYER 1: Dawn light behind doors */}
        <div className="gate-dawn-back" />

        {/* LAYER 2: 3D Doors chamber */}
        <div className="gate-doors-stage">
          <div ref={leftDoorRef} className="gate-door gate-door--left">
            <img src="/assets/cutouts/1-left-door.webp" alt="" draggable={false} />
            <div className="gate-sheen" />
            <div ref={leftShadeRef} className="gate-door-shade" />
          </div>
          <div ref={rightDoorRef} className="gate-door gate-door--right">
            <img src="/assets/cutouts/2-right-door-mirror.webp" alt="" draggable={false} />
            <div className="gate-sheen" />
            <div ref={rightShadeRef} className="gate-door-shade" />
          </div>
          {/* Subtle idle vertical door-seam crease shadow & warm dawn glow */}
          <div className="gate-seam-shadow" aria-hidden="true" />
          <div className="gate-seam-idle-glow" aria-hidden="true" />
          {/* Door seam light beam (0.4s) */}
          <div ref={seamRef} className="gate-seam-light" />
        </div>

        {/* Dawn light flood (1.2s) */}
        <div ref={floodRef} className="gate-light-flood" />

        {/* 6 idle drifting dust motes */}
        <div className="gate-motes" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`gate-mote gate-mote--${i}`} />
          ))}
        </div>

        {/* 20-petal outward burst canvas (1.2s) */}
        <canvas ref={burstCanvasRef} className="gate-burst-canvas" aria-hidden="true" />

        {/* LAYER 3, 4, 5: Arch frame + Hanging jasmine + Two brass bells */}
        <div ref={archRef} className="gate-arch-wrap">
          <svg className="gate-arch-svg" viewBox="0 0 390 844" fill="none" preserveAspectRatio="none">
            <path
              d="M0 844 L0 0 L390 0 L390 844 L366 844 L366 218
                 C366 184, 344 162, 318 156
                 C322 128, 304 102, 278 96
                 C268 68, 240 48, 214 50
                 C204 34, 195 22, 195 22
                 C195 22, 186 34, 176 50
                 C150 48, 122 68, 112 96
                 C86 102, 68 128, 72 156
                 C46 162, 24 184, 24 218
                 L24 844 Z"
              fill="#F7F2E7"
              fillOpacity="0.96"
            />
            <path
              d="M24 844 L24 218
                 C24 184, 46 162, 72 156
                 C68 128, 86 102, 112 96
                 C122 68, 150 48, 176 50
                 C186 34, 195 22, 195 22
                 C195 22, 204 34, 214 50
                 C240 48, 268 68, 278 96
                 C304 102, 322 128, 318 156
                 C344 162, 366 184, 366 218
                 L366 844"
              stroke="#A8843F"
              strokeWidth="1.4"
            />
          </svg>

          <HangingJasmine />

          {/* Two hanging brass bells (offset idle sway, swing hard at 0.2s) */}
          <div ref={bellLRef} className="gate-bell gate-bell--left">
            <BrassBell />
          </div>
          <div ref={bellRRef} className="gate-bell gate-bell--right">
            <BrassBell />
          </div>
        </div>

        {/* LAYER 6: Carved Makrana Marble Seal Medallion — low-centre */}
        <div className="gate-medallion-anchor">
          <div ref={rippleRef} className="gate-ripple-ring" aria-hidden="true" />
          <div ref={medallionRef} className="gate-medallion">
            {/* Ultra-faint organic Makrana marble veining overlay */}
            <svg className="gate-medallion-vein" viewBox="0 0 180 180" aria-hidden="true">
              <filter id="makranaVein" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.022 0.055" numOctaves="3" seed="7" result="noise" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.56  0 0 0 0 0.49  0 0 0 0 0.36  0 0 0 0.16 0"
                />
              </filter>
              <circle cx="90" cy="90" r="90" filter="url(#makranaVein)" />
            </svg>
            <span className="gate-medallion-ring" aria-hidden="true" />
            <div className="gate-medallion-names-stack">
              <span className="gate-medallion-name">{CONTENT.bride.firstName}</span>
              <span className="gate-medallion-amp" aria-hidden="true">&amp;</span>
              <span className="gate-medallion-name">{CONTENT.groom.firstName}</span>
            </div>
            <div className="gate-medallion-rule-wrap" aria-hidden="true">
              <span className="gate-medallion-rule" />
              <span className="gate-medallion-diamond" />
              <span className="gate-medallion-rule" />
            </div>
            <span className="gate-medallion-tap">
              {ready ? CONTENT.gate.tapPrompt : ''}
            </span>
          </div>
        </div>

        {/* Small antique-gold blossom loader until assets decode */}
        {!ready && (
          <div className="gate-loader" role="status" aria-label="Loading invitation">
            <svg viewBox="0 0 36 36" fill="none">
              <g transform="translate(18 18)" stroke="#A8843F" strokeWidth="1.1">
                <path d="M0 -12 C4 -6, 4 -2, 0 0 C-4 -2, -4 -6, 0 -12 Z" fill="#D9929B" fillOpacity="0.4" />
                <path d="M-11 -4 C-6 -5, -2 -2, 0 0 C-3 2, -8 2, -11 -4 Z" fill="#D9929B" fillOpacity="0.32" />
                <path d="M11 -4 C6 -5, 2 -2, 0 0 C3 2, 8 2, 11 -4 Z" fill="#D9929B" fillOpacity="0.32" />
                <path d="M-7 8 C-5 3, -2 1, 0 0 C0 3, -3 7, -7 8 Z" fill="#A9C4BC" fillOpacity="0.36" />
                <path d="M7 8 C5 3, 2 1, 0 0 C0 3, 3 7, 7 8 Z" fill="#A9C4BC" fillOpacity="0.36" />
                <circle cx="0" cy="0" r="2" fill="#A8843F" />
              </g>
            </svg>
          </div>
        )}
      </button>
    </div>
  );
}
