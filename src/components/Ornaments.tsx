import { motion, useReducedMotion } from 'framer-motion';

export const POWER2_OUT = [0.22, 1, 0.36, 1] as const;
export const SINE_IN_OUT = [0.45, 0, 0.55, 1] as const;

export function LozengeRule({ delay = 0 }: { delay?: number }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="lozenge-rule" aria-hidden="true">
      <motion.span
        className="lozenge-arm"
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.0, delay, ease: SINE_IN_OUT }}
      />
      <motion.span
        className="lozenge-gem"
        initial={prefersReduced ? false : { opacity: 0, scale: 0.6, rotate: 45 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, delay, ease: SINE_IN_OUT }}
      />
      <motion.span
        className="lozenge-arm lozenge-arm--right"
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, delay, ease: SINE_IN_OUT }}
      />
    </div>
  );
}

export function SingleLozenge({ delay = 0 }: { delay?: number }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className="single-lozenge"
      aria-hidden="true"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.5, rotate: 45 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 45 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: SINE_IN_OUT }}
    />
  );
}
