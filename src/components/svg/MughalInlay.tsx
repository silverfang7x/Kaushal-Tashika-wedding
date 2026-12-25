import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { POWER2_OUT, SINE_IN_OUT } from '../Ornaments';

/**
 * Refined Mughal pietra dura lotus-petal rosette helper (pointed 5-petal geometry,
 * never rounded heart-like shapes).
 */
function LotusBlossom({
  cx,
  cy,
  scale = 1,
  rotate = 0,
  delay = 0,
  inView,
  prefersReduced,
}: {
  cx: number;
  cy: number;
  scale?: number;
  rotate?: number;
  delay?: number;
  inView: boolean;
  prefersReduced: boolean | null;
}) {
  return (
    <motion.g
      style={{ transformOrigin: `${cx}px ${cy}px` }}
      initial={prefersReduced ? false : { scale: 0.5 * scale, opacity: 0, rotate }}
      animate={
        inView || prefersReduced
          ? { scale, opacity: 1, rotate }
          : { scale: 0.5 * scale, opacity: 0, rotate }
      }
      transition={{ duration: 0.85, delay, ease: SINE_IN_OUT }}
    >
      <g transform={`translate(${cx} ${cy})`} stroke="#A8843F" strokeWidth="0.7" strokeLinejoin="round">
        {/* Outer pointed petals */}
        <path d="M0 -9 C2.8 -5, 3 -1.5, 0 0 C-3 -1.5, -2.8 -5, 0 -9 Z" fill="#D9929B" fillOpacity="0.45" />
        <path d="M-8.5 -3.5 C-4.8 -4, -1.8 -2, 0 0 C-2.2 1.2, -5.8 0.8, -8.5 -3.5 Z" fill="#D9929B" fillOpacity="0.34" />
        <path d="M8.5 -3.5 C4.8 -4, 1.8 -2, 0 0 C2.2 1.2, 5.8 0.8, 8.5 -3.5 Z" fill="#D9929B" fillOpacity="0.34" />
        <path d="M-5.5 5.8 C-4.5 2.4, -2.2 0.8, 0 0 C0.2 2.4, -2 5.4, -5.5 5.8 Z" fill="#D9929B" fillOpacity="0.28" />
        <path d="M5.5 5.8 C4.5 2.4, 2.2 0.8, 0 0 C-0.2 2.4, 2 5.4, 5.5 5.8 Z" fill="#D9929B" fillOpacity="0.28" />
        <circle cx="0" cy="0" r="1.45" fill="#A8843F" stroke="none" />
      </g>
    </motion.g>
  );
}

/**
 * Hand-authored symmetrical Mughal pietra dura frieze vine
 * with antique-gold stem, slender jade leaves, and 8 pointed lotus blossoms.
 */
export function InlayVine({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const draw = (delay: number, duration = 1.15) => ({
    initial: prefersReduced ? false : { pathLength: 0, opacity: 0 },
    animate:
      inView || prefersReduced
        ? { pathLength: 1, opacity: 1 }
        : { pathLength: 0, opacity: 0 },
    transition: { duration, delay, ease: POWER2_OUT },
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 80"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Symmetrical scrolling antique-gold stem radiating from centre */}
      <motion.path
        d="M180 40 C158 18, 128 20, 108 40 C88 60, 58 62, 34 40 C26 32, 18 36, 14 42"
        stroke="#A8843F"
        strokeWidth="1"
        {...draw(0, 1.35)}
      />
      <motion.path
        d="M180 40 C202 18, 232 20, 252 40 C272 60, 302 62, 326 40 C334 32, 342 36, 346 42"
        stroke="#A8843F"
        strokeWidth="1"
        {...draw(0, 1.35)}
      />

      {/* Slender inlaid jade leaves */}
      <g stroke="#5A837B" strokeWidth="0.75" fill="#A9C4BC" fillOpacity="0.34">
        <motion.path d="M148 26 C140 16, 128 16, 126 24 C134 28, 142 28, 148 26 Z" {...draw(0.25, 0.7)} />
        <motion.path d="M212 26 C220 16, 232 16, 234 24 C226 28, 218 28, 212 26 Z" {...draw(0.25, 0.7)} />
        <motion.path d="M92 52 C82 62, 70 60, 68 52 C76 48, 84 48, 92 52 Z" {...draw(0.45, 0.7)} />
        <motion.path d="M268 52 C278 62, 290 60, 292 52 C284 48, 276 48, 268 52 Z" {...draw(0.45, 0.7)} />
        <motion.path d="M52 48 C44 36, 34 32, 30 38 C38 44, 46 46, 52 48 Z" {...draw(0.65, 0.7)} />
        <motion.path d="M308 48 C316 36, 326 32, 330 38 C322 44, 314 46, 308 48 Z" {...draw(0.65, 0.7)} />
      </g>

      {/* Centre diamond bud */}
      <motion.path
        d="M180 34 L185 40 L180 46 L175 40 Z"
        stroke="#A8843F"
        strokeWidth="0.9"
        fill="#F7F2E7"
        {...draw(0.15, 0.8)}
      />

      {/* 8 pointed pietra dura lotus blossoms arranged strictly symmetrically (4 + 4) */}
      <LotusBlossom cx={136} cy={22} scale={0.88} rotate={-14} delay={0.3} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={224} cy={22} scale={0.88} rotate={14} delay={0.3} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={108} cy={40} scale={0.78} rotate={-28} delay={0.48} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={252} cy={40} scale={0.78} rotate={28} delay={0.48} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={72} cy={56} scale={0.75} rotate={-10} delay={0.65} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={288} cy={56} scale={0.75} rotate={10} delay={0.65} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={34} cy={40} scale={0.66} rotate={-40} delay={0.8} inView={inView} prefersReduced={prefersReduced} />
      <LotusBlossom cx={326} cy={40} scale={0.66} rotate={40} delay={0.8} inView={inView} prefersReduced={prefersReduced} />
    </svg>
  );
}

/**
 * Hand-authored Mughal arch outlines ready for stroke animation.
 */
export function JharokhaArchOutline({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();

  const draw = (delay: number) => ({
    initial: prefersReduced ? false : { pathLength: 0, opacity: 0.3 },
    animate:
      inView || prefersReduced
        ? { pathLength: 1, opacity: 1 }
        : { pathLength: 0, opacity: 0.3 },
    transition: { duration: 1.6, delay, ease: POWER2_OUT },
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 440"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M28 424 L28 198 C28 176, 42 162, 60 156 C54 136, 66 116, 86 112 C88 88, 108 72, 130 74 C138 52, 158 36, 180 20 C202 36, 222 52, 230 74 C252 72, 272 88, 274 112 C294 116, 306 136, 300 156 C318 162, 332 176, 332 198 L332 424"
        stroke="#A8843F"
        strokeWidth="1.35"
        {...draw(0)}
      />
      <motion.path
        d="M38 424 L38 202 C38 184, 50 172, 68 166 C63 148, 74 128, 94 124 C97 102, 114 86, 135 87 C144 66, 162 49, 180 34 C198 49, 216 66, 225 87 C246 86, 263 102, 266 124 C286 128, 297 148, 292 166 C310 172, 322 184, 322 202 L322 424"
        stroke="#A9C4BC"
        strokeWidth="1"
        {...draw(0.25)}
      />
      <motion.path
        d="M180 6 L185 13 L180 20 L175 13 Z"
        stroke="#A8843F"
        strokeWidth="1.1"
        {...draw(0.5)}
      />
    </svg>
  );
}
