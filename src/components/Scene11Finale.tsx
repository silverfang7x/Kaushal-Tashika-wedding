import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../content';
import { gsap, prefersReducedMotion } from '../motion/gsapSetup';

interface FloatingDiya {
  x: number;
  y: number;
  vy: number;
  driftPhase: number;
  rippleAge: number;
  flickerPhase: number;
  scale: number;
}

const MAX_DIYAS = 14;

/**
 * S11 — Moonlit Pond Finale (full-screen interactive diya canvas):
 * - Painted moon & Taj stay completely clear
 * - Tap the pond water to float a brass diya (max 14, oldest reused, one canvas, zero backend)
 * - Special request, Sign-off, Names & Date on warm ivory panel below the pond
 */
export function Scene11Finale({ onWatchAgain }: { onWatchAgain: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const diyasRef = useRef<FloatingDiya[]>([]);
  const [diyaCount, setDiyaCount] = useState(0);

  // Single high-DPI canvas loop for interactive floating diyas + subtle fireflies
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    const reduced = prefersReducedMotion();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 390;
      height = rect.height || 300;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seed 5 glowing floating diyas strictly on the pond water
    if (diyasRef.current.length === 0) {
      const seeds = [
        [0.24, 0.56],
        [0.44, 0.42],
        [0.58, 0.62],
        [0.72, 0.46],
        [0.36, 0.72],
      ];
      diyasRef.current = seeds.map(([px, py], i) => ({
        x: px * width,
        y: py * height,
        vy: 0.08 + (i % 3) * 0.03,
        driftPhase: i * 1.4,
        rippleAge: 0.8 + i * 0.35,
        flickerPhase: i * 1.1,
        scale: 0.45 + 0.65 * py,
      }));
      setDiyaCount(seeds.length);
    }

    const sunMotes = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.85,
      phase: i * 0.85,
      r: 1.0 + Math.random() * 1.5,
      isPetal: i % 4 === 0,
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
      t += 0.025;
      ctx.clearRect(0, 0, width, height);

      // Subtle daytime sunlight shimmer ribbons across the pond surface
      if (!reduced) {
        for (let r = 0; r < 6; r++) {
          const sy = height * (0.14 + r * 0.14);
          const sx = width * 0.5 + Math.sin(t * 0.65 + r * 1.3) * (width * 0.18);
          const sw = 44 + (r % 3) * 28;
          const sa = 0.08 + (Math.sin(t * 1.2 + r * 1.7) * 0.5 + 0.5) * 0.14;
          const sgrad = ctx.createLinearGradient(sx - sw, sy, sx + sw, sy);
          sgrad.addColorStop(0, 'rgba(255, 250, 232, 0)');
          sgrad.addColorStop(0.5, `rgba(255, 250, 232, ${sa.toFixed(3)})`);
          sgrad.addColorStop(1, 'rgba(255, 250, 232, 0)');
          ctx.fillStyle = sgrad;
          ctx.fillRect(sx - sw, sy, sw * 2, 2.2);
        }

        // Gentle warm sunlit dust motes & drifting blush lotus petals
        for (const m of sunMotes) {
          const mx = m.x + Math.sin(t * 0.45 + m.phase) * 18;
          const my = m.y + Math.cos(t * 0.32 + m.phase) * 9;
          if (m.isPetal) {
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(Math.sin(t * 0.7 + m.phase) * 0.5);
            ctx.fillStyle = 'rgba(217, 146, 155, 0.48)';
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.2, 2.1, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            const a = 0.22 + (Math.sin(t * 1.3 + m.phase) * 0.5 + 0.5) * 0.42;
            ctx.fillStyle = `rgba(255, 248, 224, ${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(mx, my, m.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw luminous floating brass diyas drifting naturally across the pond
      const list = diyasRef.current;
      for (let i = 0; i < list.length; i++) {
        const d = list[i];
        if (!reduced) {
          d.y = Math.max(height * 0.14, d.y - d.vy);
          d.x += Math.sin(t * 0.55 + d.driftPhase) * 0.14;
          d.rippleAge += 0.016;
          // Perspective shrink as diya drifts toward distant Taj
          d.scale = 0.48 + 0.62 * Math.min(1, d.y / height);
        }

        const s = d.scale;
        const bob = reduced ? 0 : Math.sin(t * 1.8 + d.driftPhase) * 1.2;
        const dy = d.y + bob;
        const flick = reduced ? 1 : 0.9 + Math.sin(t * 5.0 + d.flickerPhase) * 0.12;

        // Smooth expanding golden ripple rings
        if (d.rippleAge < 3.6) {
          const r1 = 9 + d.rippleAge * 20;
          const alpha = Math.max(0, 0.58 * (1 - d.rippleAge / 3.6));
          ctx.strokeStyle = `rgba(246, 223, 160, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.ellipse(d.x, dy + 3.5 * s, r1, r1 * 0.3, 0, 0, Math.PI * 2);
          ctx.stroke();

          if (d.rippleAge > 0.45) {
            const r2 = 6 + (d.rippleAge - 0.45) * 15;
            const alpha2 = Math.max(0, 0.34 * (1 - d.rippleAge / 3.6));
            ctx.strokeStyle = `rgba(255, 245, 210, ${alpha2.toFixed(2)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.ellipse(d.x, dy + 3.5 * s, r2, r2 * 0.3, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // Subtle shimmering inverted water reflection beneath each diya
        const refGrad = ctx.createRadialGradient(d.x, dy + 10 * s, 1, d.x, dy + 12 * s, 14 * s * flick);
        refGrad.addColorStop(0, 'rgba(255, 232, 168, 0.45)');
        refGrad.addColorStop(1, 'rgba(255, 232, 168, 0)');
        ctx.fillStyle = refGrad;
        ctx.beginPath();
        ctx.ellipse(d.x, dy + 10 * s, 10 * s * flick, 14 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        // Warm golden radial flame glow
        const glow = ctx.createRadialGradient(d.x, dy - 3 * s, 1, d.x, dy - 3 * s, 24 * s * flick);
        glow.addColorStop(0, 'rgba(255, 244, 198, 0.78)');
        glow.addColorStop(0.4, 'rgba(218, 174, 82, 0.32)');
        glow.addColorStop(1, 'rgba(168, 132, 63, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(d.x, dy - 3 * s, 24 * s * flick, 0, Math.PI * 2);
        ctx.fill();

        // Brass diya saucer with soft highlight rim
        ctx.fillStyle = '#A8843F';
        ctx.beginPath();
        ctx.ellipse(d.x, dy + 2 * s, 8 * s, 3.4 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 244, 210, 0.65)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Flame outer amber teardrop & warm cream core
        ctx.fillStyle = '#F2C15A';
        ctx.beginPath();
        ctx.moveTo(d.x, dy - 10 * s * flick);
        ctx.quadraticCurveTo(d.x + 3.6 * s, dy - 1 * s, d.x, dy + 1.2 * s);
        ctx.quadraticCurveTo(d.x - 3.6 * s, dy - 1 * s, d.x, dy - 10 * s * flick);
        ctx.fill();

        ctx.fillStyle = '#FFF9E0';
        ctx.beginPath();
        ctx.moveTo(d.x, dy - 7 * s * flick);
        ctx.quadraticCurveTo(d.x + 1.8 * s, dy - 1 * s, d.x, dy + 0.6 * s);
        ctx.quadraticCurveTo(d.x - 1.8 * s, dy - 1 * s, d.x, dy - 7 * s * flick);
        ctx.fill();
      }
    };

    gsap.ticker.add(render);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      gsap.ticker.remove(render);
    };
  }, []);

  const handleWaterTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = Math.max(rect.height * 0.22, e.clientY - rect.top);

    const newDiya: FloatingDiya = {
      x,
      y,
      vy: 0.14 + Math.random() * 0.08,
      driftPhase: Math.random() * Math.PI * 2,
      rippleAge: 0,
      flickerPhase: Math.random() * Math.PI * 2,
      scale: 1,
    };

    const list = diyasRef.current;
    if (list.length >= MAX_DIYAS) {
      // Reuse oldest slot
      list.shift();
    }
    list.push(newDiya);
    setDiyaCount(list.length);
  };

  return (
    <section ref={sectionRef} className="s11-scene" aria-label="Moonlit Pond Finale">
      {/* Bright daytime Taj & turquoise lotus pond plate with soft feathered top & bottom edges */}
      <div className="s11-plate plate-9-16">
        <img
          src="/art/day-taj-pond.webp"
          alt="Sunlit Taj Mahal reflected in a turquoise lotus pond"
          className="plate-img"
          loading="lazy"
        />
        <div className="s11-edge-feather s11-edge-feather--top" aria-hidden="true" />
        <div className="s11-edge-feather s11-edge-feather--bottom" aria-hidden="true" />

        {/* Interactive diya canvas positioned strictly over the pond area (top: 56% -> bottom) */}
        <div
          className="s11-pond-interactive"
          onClick={handleWaterTap}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const fakeX = 160 + (Math.random() - 0.5) * 140;
              const fakeY = 170 + (Math.random() - 0.5) * 60;
              const list = diyasRef.current;
              if (list.length >= MAX_DIYAS) list.shift();
              list.push({
                x: fakeX,
                y: fakeY,
                vy: 0.16,
                driftPhase: Math.random() * 6,
                rippleAge: 0,
                flickerPhase: Math.random() * 6,
                scale: 1,
              });
              setDiyaCount(list.length);
            }
          }}
          aria-label="Tap the water to float a diya for the couple"
        >
          <canvas ref={canvasRef} className="s11-diya-canvas" />

          <p className="s11-tap-hint">
            Tap the water to float a diya for the couple.
            {diyaCount > 0 ? ` (${diyaCount}/${MAX_DIYAS})` : ''}
          </p>
        </div>
      </div>

      {/* Graceful compact closing sign-off below the pond */}
      <div className="s11-closing-ivory">
        <p className="s11-signoff">{CONTENT.signOff}</p>
        <p className="s11-names">{CONTENT.familySignOff}</p>

        <button type="button" className="s11-replay-btn" onClick={onWatchAgain}>
          Watch again
        </button>

        {/* Understated boutique creator credit footer */}
        <footer className="s11-creator-footer">
          <div className="s11-creator-rule" aria-hidden="true" />
          <p className="s11-creator-prompt">{CONTENT.creatorFooter.prompt}</p>
          <div className="s11-creator-links">
            <a
              className="s11-creator-link"
              href={`mailto:${CONTENT.creatorFooter.email}`}
            >
              {CONTENT.creatorFooter.email}
            </a>
            <span className="s11-creator-sep" aria-hidden="true">·</span>
            <a
              className="s11-creator-link"
              href={`tel:${CONTENT.creatorFooter.phone.replace(/\s+/g, '')}`}
            >
              {CONTENT.creatorFooter.phone}
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
