import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { lenis } from './useSmoothScroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * The sign-off. As the section scrolls in, the letters fly in from scattered positions, then fill
 * with ink one after another (outline → solid, left to right), and the full stop drops in with a
 * bounce. Once assembled the letters float in a slow wave; hovering one makes it hop.
 */

const lines: { text: string; tone: 'ink' | 'accent'; align: string }[] = [
  { text: 'Thank', tone: 'ink', align: 'justify-start' },
  { text: 'you', tone: 'accent', align: 'justify-end' },
];

function Letter({ ch, tone }: { ch: string; tone: 'ink' | 'accent' }) {
  const colour = tone === 'ink' ? 'var(--ink)' : 'var(--accent)';
  return (
    <span data-ch className="inline-block will-change-transform">
      <span
        data-float
        className="ty-letter inline-block"
        style={{
          WebkitTextStroke: `clamp(1px, 0.25vw, 3px) ${colour}`,
          backgroundImage: `linear-gradient(90deg, ${colour} 50%, transparent 50%)`,
        }}
      >
        {ch}
      </span>
    </span>
  );
}

export default function ThankYou() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const chars = gsap.utils.toArray<HTMLElement>('[data-ch]');
      const floats = gsap.utils.toArray<HTMLElement>('[data-float]');
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let floating: gsap.core.Tween | null = null;
        const startFloat = () => {
          if (floating) return;
          floating = gsap.to(floats, {
            yPercent: -6,
            duration: 1.6,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            stagger: { each: 0.12, repeat: -1, yoyo: true },
          });
        };
        const stopFloat = () => {
          floating?.kill();
          floating = null;
          gsap.to(floats, { yPercent: 0, duration: 0.4 });
        };

        const small = window.innerWidth < 768;
        // phones: a real entrance — the whole sequence plays once as soon as the words come into view
        // laptops: the sequence follows the scroll
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: small ? startFloat : undefined,
          scrollTrigger: small
            ? { trigger: root.current, start: 'top 70%', toggleActions: 'play none none none', once: true }
            : {
                trigger: root.current,
                start: 'top 85%',
                end: 'center 55%',
                scrub: 0.8,
                onLeave: startFloat,
                onEnterBack: stopFloat,
              },
        });

        // 1. scattered letters fly into place
        tl.from(chars, {
          xPercent: () => gsap.utils.random(small ? -80 : -140, small ? 80 : 140),
          yPercent: () => gsap.utils.random(small ? -130 : -220, small ? 110 : 160),
          rotation: () => gsap.utils.random(-70, 70),
          scale: () => gsap.utils.random(0.25, 1.7),
          opacity: 0,
          duration: 1,
          stagger: { each: 0.06, from: 'random' },
        });
        // 2. each letter fills with ink, left to right, one after another
        tl.to(floats, { backgroundPositionX: '0%', duration: 0.6, ease: 'power2.inOut', stagger: 0.07 }, '-=0.35');
        // 3. the full stop drops in and bounces
        tl.fromTo(
          '[data-dot]',
          { yPercent: -900, scale: 0.4, autoAlpha: 0 },
          { yPercent: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: 'bounce.out', immediateRender: true },
          '-=0.45'
        );
        tl.from('[data-after]', { opacity: 0, y: 20, duration: 0.4 }, '-=0.2');

        // at the very bottom, trying to scroll further replays the whole sign-off
        let replaying: gsap.core.Timeline | null = null;
        const replay = () => {
          if (replaying?.isActive()) return;
          if (!small && tl.progress() < 1) return; // laptops: only once it has been fully built by scrolling
          floating?.kill();
          floating = null;
          const dots = root.current?.querySelector('[data-dot]');
          replaying = gsap
            .timeline({ defaults: { ease: 'power3.out' }, onComplete: startFloat })
            .to(chars, {
              xPercent: () => gsap.utils.random(small ? -80 : -140, small ? 80 : 140),
              yPercent: () => gsap.utils.random(small ? -130 : -220, small ? 110 : 160),
              rotation: () => gsap.utils.random(-70, 70),
              scale: () => gsap.utils.random(0.25, 1.7),
              opacity: 0,
              duration: 0.45,
              ease: 'power2.in',
              stagger: { each: 0.025, from: 'random' },
            })
            .set(floats, { yPercent: 0, backgroundPositionX: '100%' })
            .to(dots ?? [], { yPercent: -900, scale: 0.4, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 0)
            .to(chars, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.9, stagger: { each: 0.05, from: 'random' } })
            .to(floats, { backgroundPositionX: '0%', duration: 0.5, ease: 'power2.inOut', stagger: 0.06 }, '-=0.3')
            .to(dots ?? [], { yPercent: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: 'bounce.out' }, '-=0.4');
        };
        const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const onWheel = (e: WheelEvent) => {
          if (e.deltaY > 0 && atBottom()) replay();
        };
        let touchY = 0;
        const onTouchStart = (e: TouchEvent) => {
          touchY = e.touches[0].clientY;
        };
        const onTouchMove = (e: TouchEvent) => {
          if (touchY - e.touches[0].clientY > 30 && atBottom()) replay(); // finger moving up = scrolling on
        };
        window.addEventListener('wheel', onWheel, { passive: true });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });

        return () => {
          floating?.kill();
          replaying?.kill();
          window.removeEventListener('wheel', onWheel);
          window.removeEventListener('touchstart', onTouchStart);
          window.removeEventListener('touchmove', onTouchMove);
        };
      });

      // a little hop on hover
      const hop = (e: Event) => {
        const el = (e.currentTarget as HTMLElement).querySelector('[data-float]');
        if (el) gsap.fromTo(el, { y: 0 }, { y: '-0.18em', duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: 'auto' });
      };
      chars.forEach(c => c.addEventListener('mouseenter', hop));
      return () => chars.forEach(c => c.removeEventListener('mouseenter', hop));
    },
    { scope: root }
  );

  // a long, smooth glide back to the top; the pinned book lets it pass (data-pass-through)
  const toTop = () => {
    // phones: the browser's own smooth scroll runs on the compositor, so the sticky card stack stays
    // rock-steady on the way up (a JS-driven glide makes sticky cards trail a frame behind and jiggle)
    if (window.matchMedia('(max-width: 767px), (pointer: coarse)').matches || !lenis) {
      lenis?.stop();
      const done = () => {
        window.removeEventListener('scrollend', done);
        clearTimeout(fallback);
        lenis?.start();
      };
      const fallback = window.setTimeout(done, 4000);
      window.addEventListener('scrollend', done, { once: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const distance = window.scrollY;
    const duration = Math.min(3.2, 1.2 + distance / 6000);
    const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
    lenis.scrollTo(0, { duration, easing: easeInOutQuart, force: true });
  };

  return (
    <section
      ref={root}
      aria-label="Thank you"
      className="relative flex flex-col justify-center overflow-hidden px-4 pb-16 pt-20 sm:px-8 md:min-h-[100svh] md:py-24"
    >
      <h2 className="display mx-auto w-full max-w-[1400px] text-[36vw] font-extrabold !leading-[0.8] tracking-[-0.06em] md:text-[clamp(6rem,30vw,30rem)]">
        {lines.map((line, li) => (
          <span key={line.text} className={`flex ${line.align}`}>
            {Array.from(line.text).map((ch, i) => (
              <Letter key={`${li}-${i}`} ch={ch} tone={line.tone} />
            ))}
            {li === lines.length - 1 && (
              <span
                data-dot
                aria-hidden
                className="mb-[0.08em] ml-[0.04em] inline-block size-[0.17em] self-end rounded-full bg-accent"
              />
            )}
          </span>
        ))}
      </h2>

      <div data-after className="mx-auto mt-10 flex w-full max-w-[1400px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="label text-muted">for scrolling all the way down</p>
        <button
          data-pass-through
          onClick={toTop}
          className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/80 px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper sm:py-2.5"
        >
          Back to top <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
        </button>
      </div>
    </section>
  );
}
