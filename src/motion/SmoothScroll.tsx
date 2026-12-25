import Lenis from 'lenis';
import { type ReactNode, useEffect } from 'react';
import { gsap, prefersReducedMotion, ScrollTrigger, scrollMotion } from './gsapSetup';

/**
 * Syncs Lenis smooth wheel scrolling to ScrollTrigger through gsap.ticker.
 * Native touch scroll is deliberately preserved (syncTouch: false).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false, // Keep native touch scroll on phones
      wheelMultiplier: 0.9,
    });

    const onScroll = (e: Lenis) => {
      scrollMotion.velocity = e.velocity || 0;
      const limit = e.limit || 1;
      scrollMotion.progress = Math.max(0, Math.min(1, e.scroll / limit));
      ScrollTrigger.update();
    };

    lenis.on('scroll', onScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
      // Gentle decay so swingers settle smoothly when scrolling stops
      scrollMotion.velocity *= 0.92;
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Ensure ScrollTrigger measures cleanly after web fonts settle
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
