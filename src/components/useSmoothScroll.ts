import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// don't re-measure every time the mobile address bar shows/hides — that causes jumps
ScrollTrigger.config({ ignoreMobileResize: true });

export let lenis: Lenis | null = null;
/** set by a section that handles the end of a swipe itself (the phone card stack), so the generic glide skips it */
export const touchEnd = { handled: false };

/** How far a flick keeps gliding: finger speed (px/ms) × this many ms … */
const GLIDE_MS = 260;
/** … but never more than this share of the screen, so one swipe can't pass more than one card. */
const GLIDE_MAX = 0.6;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Touch: the page follows the finger 1:1 (syncTouch). Lenis' own fling is switched off
    // (exponent 0) and replaced by the short, capped glide below.
    const l = new Lenis({
      lerp: 0.1,
      anchors: { offset: -20 },
      syncTouch: true,
      touchInertiaExponent: 0,
      touchMultiplier: 1,
    });
    lenis = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // finger speed over the last ~100ms of the drag
    let samples: { y: number; t: number }[] = [];
    const onStart = (e: TouchEvent) => {
      samples = [{ y: e.touches[0].clientY, t: e.timeStamp }];
    };
    const onMove = (e: TouchEvent) => {
      samples.push({ y: e.touches[0].clientY, t: e.timeStamp });
      while (samples.length > 2 && e.timeStamp - samples[0].t > 100) samples.shift();
    };
    const onEnd = (e: TouchEvent) => {
      if (touchEnd.handled) {
        touchEnd.handled = false;
        return;
      }
      if (samples.length < 2) return;
      const a = samples[0];
      const b = samples[samples.length - 1];
      const dt = Math.max(16, e.timeStamp - a.t);
      if (e.timeStamp - b.t > 80) return; // finger paused before lifting: no glide
      const speed = (a.y - b.y) / dt; // px/ms, positive = finger moved up = scroll down
      const cap = window.innerHeight * GLIDE_MAX;
      const glide = Math.max(-cap, Math.min(cap, speed * GLIDE_MS));
      if (Math.abs(glide) < 12) return;
      l.scrollTo(l.scroll + glide, { duration: 0.8, easing: easeOut });
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, []);
}
