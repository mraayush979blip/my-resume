import { useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

const apply = (t: Theme) => {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem('theme', t);
  } catch {
    /* private mode */
  }
};

/* the reveal: a circle with a rippling edge that grows out of the toggle until it covers the screen */
const POINTS = 180; // points around the edge (enough to stay round at full-screen size)
const FRAMES = 28; // keyframes
const RIPPLES = 9; // waves around the circle
const DURATION = 1100;

function waveFrames(cx: number, cy: number) {
  // far enough to cover the furthest corner, plus the ripple height
  const reach = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 60;
  const frames: Keyframe[] = [];
  for (let f = 0; f <= FRAMES; f++) {
    const t = f / FRAMES;
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
    const r = reach * eased;
    // ripples swell while the wave travels and settle as it reaches the far corner
    const amp = Math.min(46, r * 0.09) * Math.sin(Math.PI * Math.min(1, t * 1.15));
    const phase = t * Math.PI * 3;
    const pts: string[] = [];
    for (let k = 0; k < POINTS; k++) {
      const a = (k / POINTS) * Math.PI * 2;
      const rr = Math.max(0, r + amp * Math.sin(a * RIPPLES + phase));
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)}px ${(cy + rr * Math.sin(a)).toFixed(1)}px`);
    }
    frames.push({ clipPath: `polygon(${pts.join(',')})` });
  }
  return frames;
}

/** quarter-circle around the top-right corner (100,0) with a rippling rim; `phase` moves the ripples */
function cornerBlob(phase: number) {
  const pts: string[] = [];
  const steps = 40;
  for (let k = 0; k <= steps; k++) {
    const a = Math.PI / 2 + (k / steps) * (Math.PI / 2); // from straight down to straight left
    const r = 74 + 5 * Math.sin(a * 7 + phase);
    pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`);
  }
  return `M100,0 L${pts.join(' L')} Z`;
}
const CORNER_A = cornerBlob(0);
const CORNER_B = cornerBlob(Math.PI);

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(read);
  const dark = theme === 'dark';

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = dark ? 'light' : 'dark';
    const swap = () => {
      flushSync(() => setTheme(next));
      apply(next);
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) {
      swap();
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    const cx = box.right - 30; // the icon tucked into the corner
    const cy = box.top + 30;
    document.documentElement.classList.add('theme-wave');
    const vt = document.startViewTransition(swap);
    vt.ready.then(() => {
      document.documentElement.animate(waveFrames(cx, cy), {
        duration: DURATION,
        easing: 'linear', // easing is baked into the frames
        pseudoElement: '::view-transition-new(root)',
      });
    });
    vt.finished.finally(() => document.documentElement.classList.remove('theme-wave'));
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      className="corner-wave group fixed right-0 top-0 z-[60] size-[86px] origin-top-right transition-transform duration-300 ease-out hover:scale-110 focus-visible:scale-110 focus-visible:outline-none"
    >
      {/* a quarter-circle with a rippling edge, tucked into the corner */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_6px_14px_rgb(0_0_0/0.25)]" aria-hidden>
        <path d={CORNER_A} fill="var(--ink)">
          <animate attributeName="d" dur="5s" repeatCount="indefinite" values={`${CORNER_A};${CORNER_B};${CORNER_A}`} calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
        </path>
      </svg>
      <span className="absolute right-[18px] top-[18px] grid size-6 place-items-center text-paper transition-transform duration-500 group-hover:rotate-[24deg]">
        {dark ? (
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        )}
      </span>
    </button>
  );
}
