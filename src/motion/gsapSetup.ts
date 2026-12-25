import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Required mobile viewport stability (no URL-bar bounce recalculations)
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE_SETTLE = 'power2.out';
export const EASE_WATER = 'sine.inOut';
export const DEFAULT_SCRUB = 0.8;

/**
 * Shared scroll velocity & progress bus (updated from Lenis via gsap.ticker
 * with zero React re-renders so canvas and swingers stay silky 60fps).
 */
export const scrollMotion = {
  velocity: 0,
  progress: 0,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
