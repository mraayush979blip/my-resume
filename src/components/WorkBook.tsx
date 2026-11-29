import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Observer } from 'gsap/Observer';
import { useGSAP } from '@gsap/react';
import { Arrow } from './Icons';
import { lenis } from './useSmoothScroll';
import { asset, projects, type Project } from '../data';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PAPER = '#f6f2e9';
const PAPER_INK = '#161513';
const n = projects.length;
const pad = (k: number) => String(k).padStart(2, '0');
const logoSrc = (p: Project) => (p.logo ? (p.logo.startsWith('http') ? p.logo : asset(p.logo)) : undefined);

/* ---------- shared bits ---------- */

function Links({ p, compact = false }: { p: Project; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 font-medium ${compact ? 'text-[13px]' : 'text-sm'}`}>
      <a
        href={`./project-${p.slug}.html`}
        className="group inline-flex items-center gap-2 rounded-full bg-current/10 px-4 py-2 ring-1 ring-current/30 transition hover:bg-current/20"
      >
        <span>Read case study</span>
        <Arrow className="size-4 transition-transform group-hover:rotate-45" />
      </a>
      {p.url && (
        <a href={p.url} target="_blank" rel="noreferrer" className="link-u">Live site ↗</a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className="link-u">GitHub ↗</a>
      )}
      {p.extra && (
        <a href={asset(p.extra.href)} target="_blank" rel="noreferrer" className="link-u">{p.extra.label} ↗</a>
      )}
    </div>
  );
}

function Panel({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <div className={`font-mono text-[13px] leading-7 ${className}`}>
      {(p.panel ?? []).map((line, k) => (
        <p key={k} className={line.startsWith('  ') ? 'whitespace-pre opacity-70' : ''}>{line}</p>
      ))}
    </div>
  );
}

/** Photo (or typographic stand-in) for a project. */
function Visual({ p, rounded = true, panel = true }: { p: Project; rounded?: boolean; panel?: boolean }) {
  const r = rounded ? 'rounded-xl' : '';
  if (!p.image) {
    return (
      <div className={`flex size-full flex-col justify-between p-8 ${r}`} style={{ background: p.tone, color: p.ink }}>
        {logoSrc(p) && <img src={logoSrc(p)} alt="" className="size-12 rounded-full" />}
        <Panel p={p} />
        <p className="display text-7xl font-extrabold">{p.stats[0].value}</p>
      </div>
    );
  }
  return (
    <div className={`relative size-full overflow-hidden bg-black/30 ${r}`}>
      <img src={asset(p.image)} alt={p.imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      {panel && p.overlay && p.panel && (
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-black/45 to-black/10 p-6 text-white sm:p-8">
          <Panel p={p} />
        </div>
      )}
    </div>
  );
}

/* ---------- book pages ---------- */

function TextPage({ p, i }: { p: Project; i: number }) {
  return (
    <div className="relative flex size-full flex-col px-[7%] py-[6%]" style={{ background: p.tone, color: p.ink }}>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider opacity-70">
        <span>{p.kind} · {p.year}</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-current" /> {p.status}
        </span>
      </div>
      <h3 className="display mt-[6%] text-[clamp(2.2rem,3.6vw,3.8rem)] font-extrabold">{p.name}</h3>
      <p className="mt-4 max-w-md text-[clamp(0.95rem,1.15vw,1.1rem)] leading-snug opacity-90">{p.oneLiner}</p>
      <dl className="mt-[5%] grid grid-cols-2 gap-x-6 gap-y-4">
        {p.stats.map(s => (
          <div key={s.label} className="border-t border-current/25 pt-2">
            <dd className="display text-[clamp(1.3rem,1.9vw,1.9rem)] font-bold">{s.value}</dd>
            <dt className="mt-0.5 text-[13px] leading-tight opacity-70">{s.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-[5%] line-clamp-5 max-w-lg text-[13.5px] leading-relaxed opacity-75">{p.summary}</p>
      <div className="mt-auto pt-5">
        <Links p={p} compact />
        <p className="mt-4 flex justify-between font-mono text-[11px] opacity-60">
          <span className="truncate pr-4">{p.stack.join(' · ')}</span>
          <span>{pad(i * 2 + 2)}</span>
        </p>
      </div>
      {/* spine shadow */}
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/25 to-transparent" />
    </div>
  );
}

function ImagePage({ p, i }: { p: Project; i: number }) {
  return (
    <div className="relative size-full" style={{ background: p.tone }}>
      <Visual p={p} rounded={false} />
      <div className="absolute inset-x-0 bottom-0 flex justify-between gap-4 bg-gradient-to-t from-black/60 to-transparent px-6 pb-4 pt-10 font-mono text-[11px] text-white/85">
        <span className="truncate">{p.overlay ? p.name : p.imageAlt}</span>
        <span>{pad(i * 2 + 3)}</span>
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/30 to-transparent" />
    </div>
  );
}

function CoverPage() {
  return (
    <div className="relative flex size-full flex-col justify-between p-[8%]" style={{ background: PAPER, color: PAPER_INK }}>
      <p className="font-mono text-[11px] uppercase tracking-wider opacity-60">Aayush Sharma · Work 2025–26</p>
      <div>
        <p className="display text-[clamp(3rem,6vw,6.5rem)] font-extrabold">Selected<br />work.</p>

      </div>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
        <span className="book-nudge inline-block">→</span> Scroll to turn the page
      </p>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/15 to-transparent" />
    </div>
  );
}

function IndexPage({ onJump }: { onJump: (k: number) => void }) {
  return (
    <div className="relative flex size-full flex-col p-[7%]" style={{ background: PAPER, color: PAPER_INK }}>
      <p className="font-mono text-[11px] uppercase tracking-wider opacity-60">Contents</p>
      <ol className="mt-6 flex-1 space-y-[0.4rem] overflow-hidden">
        {projects.map((p, k) => (
          <li key={p.slug}>
            <button
              onClick={() => onJump(k)}
              className="group flex w-full items-baseline gap-3 text-left text-[clamp(0.95rem,1.25vw,1.2rem)]"
            >
              <span className="font-mono text-xs text-[#e4471c]">{pad(k + 1)}</span>
              <span className="font-medium transition-colors group-hover:text-[#e4471c]">{p.name}</span>
              <span className="mb-1 flex-1 border-b border-dotted border-black/25" />
              <span className="font-mono text-xs opacity-60">p.{pad(k * 2 + 2)}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="font-mono text-[11px] opacity-50">01</p>
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/15 to-transparent" />
    </div>
  );
}

/* ---------- the book (desktop) ---------- */

/** `card`: on phones there is no book, so it reads as the next card rather than a page number. */
function BackCover({ card = false }: { card?: boolean }) {
  return (
    <div className="relative flex size-full flex-col justify-between bg-[#1b1a17] p-[9%] text-[#f3efe6]">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Aayush Sharma · Work 2025–26</p>
      <div>
        <p className="display text-[clamp(2.6rem,5vw,5rem)] font-extrabold">
          Your project
          <br />
          could be
          <br />
          <span className="text-[#ff6a3d]">{card ? 'the next one.' : 'page 24.'}</span>
        </p>
        <a
          href="#contact"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#f3efe6] px-5 py-3 text-sm font-medium text-[#161513] transition-colors hover:bg-[#ff6a3d] hover:text-white"
        >
          Start a project <Arrow className="size-4 transition-transform group-hover:rotate-45" />
        </a>
      </div>
      <div className="flex items-end justify-between font-mono text-[11px] opacity-60">
        <span>itsaayushsharma.vercel.app</span>
        {/* a little barcode, like the back of a real notebook */}
        <span className="flex h-8 items-end gap-[2px]" aria-hidden>
          {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2].map((w, k) => (
            <span key={k} className="h-full bg-current" style={{ width: w }} />
          ))}
        </span>
      </div>
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(245deg,rgb(255_255_255/0.1),transparent_45%)]" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/45 to-transparent" />
    </div>
  );
}

/* ---------- page curl ---------- */

/** strips a turning page is cut into; each bends a little more, so together they make a curve */
const STRIPS = 10;
/** how far (degrees) the free edge runs ahead of the spine at mid-turn */
const MAX_CURL = 55;

/**
 * One vertical strip of a turning page, nested inside the previous strip so rotations add up.
 * Each strip shows its own slice of the front and (mirrored) back page.
 */
function Strip({ j, front, back }: { j: number; front: ReactNode; back: ReactNode }) {
  const slice = (offset: number, content: ReactNode) => (
    <div className="absolute inset-y-0" style={{ left: `${-offset * 100}%`, width: `${STRIPS * 100}%` }}>
      {content}
    </div>
  );
  const first = j === 0;
  const last = j === STRIPS - 1;
  return (
    <div
      data-strip
      className="absolute top-0 h-full [transform-style:preserve-3d]"
      style={{
        left: first ? 0 : 'calc(100% - 1px)', // a hair of overlap hides seams between strips
        width: first ? `${100 / STRIPS}%` : 'calc(100% + 1px)',
        transformOrigin: first ? `-${GUTTER}px 50%` : '0 50%',
      }}
    >
      <div className={`absolute inset-0 overflow-hidden [backface-visibility:hidden] ${first ? 'rounded-l-[6px]' : ''} ${last ? 'rounded-r-[6px]' : ''}`}>
        {slice(j, front)}
        <span className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 'var(--shade, 0)' }} />
      </div>
      <div className={`absolute inset-0 overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)] ${first ? 'rounded-r-[6px]' : ''} ${last ? 'rounded-l-[6px]' : ''}`}>
        {slice(STRIPS - 1 - j, back)}
        <span className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 'var(--shade, 0)' }} />
      </div>
      {!last && <Strip j={j + 1} front={front} back={back} />}
    </div>
  );
}

/** Bend every strip of the curling page for a leaf rotated `rot` degrees (0 → -180). */
function bendStrips(root: HTMLElement, rot: number) {
  const strips = root.querySelectorAll<HTMLElement>('[data-strip]');
  const p = Math.min(1, Math.max(0, -rot / 180));
  const c = MAX_CURL * Math.sin(Math.PI * p); // flat at the start and end of the turn, most bent half-way
  const step = -c / (STRIPS - 1);
  let angle = rot + c * 0.5; // the page's middle stays on the flip angle; the edge leads
  strips.forEach((el, j) => {
    const own = j === 0 ? angle : step;
    if (j > 0) angle += step;
    el.style.transform = `rotateY(${own.toFixed(2)}deg)`;
    // darker where the paper turns away from the lamp
    const shade = 0.5 * Math.abs(Math.sin((angle * Math.PI) / 180));
    el.style.setProperty('--shade', shade.toFixed(3));
  });
}

/*
 * Leaves sit on the right half and rotate around the spine.
 * Leaf 0:   front = cover,      back = text of project 0
 * Leaf k>0: front = image(k-1), back = text of project k
 * Under the last leaf on the right: image of the last project.
 * After k+1 flips the open spread is (text k | image k).
 */
const FLIP = 1;
const GAP = 0.35;
/** half the gap between the two pages, where the spiral sits */
const GUTTER = 14;
const PAGE_W = `calc(50% - ${GUTTER}px)`;
const RINGS = 19;

/** Wire coil over the gap: punched holes on both pages joined by a metal loop. */
function SpiralBinding() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 z-[80] flex -translate-x-1/2 flex-col justify-evenly py-3"
      style={{ width: GUTTER * 2 + 44 }}
    >
      {Array.from({ length: RINGS }, (_, k) => (
        <svg key={k} viewBox="0 0 72 22" className="h-[22px] w-full overflow-visible">
          <defs>
            <linearGradient id={`wire-${k}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fafafa" />
              <stop offset="0.45" stopColor="#b9b9b9" />
              <stop offset="1" stopColor="#4a4a4a" />
            </linearGradient>
          </defs>
          {/* punched holes */}
          <ellipse data-lhole cx="11" cy="15" rx="4.2" ry="4.6" fill="#141312" opacity="0.85" />
          <ellipse data-rhole cx="61" cy="15" rx="4.2" ry="4.6" fill="#141312" opacity="0.85" />
          {/* wire shadow on paper */}
          <path d="M11 17 C 13 1, 59 1, 61 17" fill="none" stroke="#000" strokeOpacity="0.28" strokeWidth="4.5" strokeLinecap="round" transform="translate(1.5 3)" />
          {/* wire */}
          <path d="M11 15 C 13 -1, 59 -1, 61 15" fill="none" stroke={`url(#wire-${k})`} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M14 9 C 22 3, 50 3, 58 9" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

/* Collage of every client's world, for the front cover. [col, row, colSpan, rowSpan] on a 6×8 grid */
const COLLAGE: { src: string; alt: string; at: [number, number, number, number] }[] = [
  { src: 'img/mahaurja_preview.webp', alt: 'Mahaurja biomass plant', at: [1, 1, 4, 3] },
  { src: 'img/bhavna_mehndi.webp', alt: 'Bridal mehndi', at: [5, 1, 2, 2] },
  { src: 'img/petricor_herbs.webp', alt: 'Herbal powders', at: [5, 3, 2, 2] },
  { src: 'img/gocanteen_thali.webp', alt: 'Thali', at: [1, 4, 2, 2] },
  { src: 'img/kirtee_lighting.webp', alt: 'Architectural lighting', at: [3, 4, 2, 3] },
  { src: 'img/agriverse_fields.webp', alt: 'Mulched crop rows', at: [5, 5, 2, 2] },
  { src: 'img/certificate_handing.webp', alt: 'Certificate from the HOD', at: [1, 6, 2, 2] },
  { src: 'img/mahaurja_erp_husk.webp', alt: 'Rice husk', at: [3, 7, 2, 2] },
  { src: 'img/jawahar_speech.webp', alt: 'Speech in Indore', at: [5, 7, 2, 2] },
  { src: 'img/levelone_dev_code.webp', alt: 'Code on a monitor', at: [1, 8, 2, 1] },
];

function FrontCover() {
  return (
    <div className="relative size-full bg-[#1b1a17] p-[4.5%]">
      <div className="grid size-full grid-cols-6 grid-rows-8 gap-[6px]">
        {COLLAGE.map(c => (
          <div
            key={c.src}
            className="overflow-hidden rounded-[3px] bg-black/40"
            style={{ gridColumn: `${c.at[0]} / span ${c.at[2]}`, gridRow: `${c.at[1]} / span ${c.at[3]}` }}
          >
            <img src={asset(c.src)} alt={c.alt} className="size-full object-cover" />
          </div>
        ))}
      </div>
      {/* notebook label */}
      <div className="absolute bottom-[9%] left-1/2 w-[62%] -translate-x-1/2 rotate-[-2deg] bg-[#f6f2e9] px-[6%] py-[5%] text-[#161513] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)]">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">Work · 2025–26</p>
        <p className="display mt-2 text-[clamp(1.8rem,3vw,3rem)] font-extrabold">Aayush Sharma</p>
        <p className="mt-2 flex justify-between font-mono text-[11px] uppercase tracking-wider">
          <span>{n} client projects</span>
          <span className="text-[#e4471c]">Indore</span>
        </p>
      </div>
      {/* cover gloss + spine shade */}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.14),transparent_40%,transparent_70%,rgb(255_255_255/0.06))]" />
      <span className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/45 to-transparent" />
    </div>
  );
}

/*
 * Leaves sit on the right half and rotate around the spine.
 * Leaf 0:     front = collage cover, back = contents
 * Leaf 1:     front = "Selected work", back = text of project 0
 * Leaf k+1:   front = image(k-1),     back = text of project k
 * Last leaf: front = image of the last project, back = back cover — turning it closes the book.
 * While a cover is shut the whole book is shifted by half a page so the closed book sits centred.
 */
export function WorkBook() {
  const pin = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intentRef = useRef<Observer | null>(null);
  const goRef = useRef<(state: number) => void>(() => {});
  const L = n + 2; // leaves, including the back cover
  // the paper page currently mid-turn is drawn as a bending strip version; covers stay stiff
  const [curling, setCurling] = useState<number | null>(null);
  const syncRef = useRef<() => void>(() => {});
  // bend the freshly mounted curl page before it is painted
  useLayoutEffect(() => syncRef.current(), [curling]);

  useGSAP(
    () => {
      const leaves = gsap.utils.toArray<HTMLElement>('[data-leaf]');
      const shades = leaves.map(l => l.querySelectorAll<HTMLElement>('[data-shade]'));
      const lastShade: string[] = [];
      const setZ = () => {
        let opened = 0;
        // only the pages you can actually see are rendered: the top page on each side and any page mid-turn
        const rots = leaves.map(l => Number(gsap.getProperty(l, 'rotationY')));
        let lastDone = -1;
        rots.forEach((r, k) => {
          if (r <= -179.5) lastDone = k;
        });
        let firstIdle = L;
        for (let k = L - 1; k >= 0; k--) if (rots[k] >= -0.5) firstIdle = k;
        // which paper page is mid-turn (not the stiff covers: first and last leaf)
        let turning: number | null = null;
        rots.forEach((r, k) => {
          if (k > 0 && k < L - 1 && r < -0.5 && r > -179.5) turning = k;
        });
        setCurling(prev => (prev === turning ? prev : turning));
        const curlEl = pin.current?.querySelector<HTMLElement>('[data-curl]');
        const curlK = curlEl ? Number(curlEl.dataset.curl) : -1;
        if (curlEl && curlK >= 0) {
          const r = rots[curlK];
          bendStrips(curlEl, r);
          curlEl.style.zIndex = String(r < -90 ? curlK + 1 : L + 2 - curlK);
        }
        leaves.forEach((leaf, k) => {
          const v = k >= lastDone && k <= firstIdle && k !== curlK ? 'visible' : 'hidden';
          if (leaf.style.visibility !== v) leaf.style.visibility = v;
        });
        leaves.forEach((leaf, k) => {
          const rot = Number(gsap.getProperty(leaf, 'rotationY'));
          if (rot <= -179) opened = k + 1;
          const z = String(rot < -90 ? k + 1 : L + 2 - k);
          if (leaf.style.zIndex !== z) leaf.style.zIndex = z;
          const curl = (Math.round(Math.sin((Math.abs(rot) * Math.PI) / 180) * 45) / 100).toString();
          if (lastShade[k] !== curl) {
            lastShade[k] = curl;
            shades[k].forEach(s => (s.style.opacity = curl));
          }
        });
        if (label.current)
          label.current.textContent =
            opened === 0
              ? 'Cover'
              : opened === 1
                ? 'Contents'
                : opened >= L
                  ? 'The end'
                  : `${pad(opened - 1)} / ${pad(n)} · ${projects[opened - 2].name}`;
      };

      syncRef.current = setZ;
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onUpdate: setZ });
      tl.fromTo('[data-book]', { xPercent: -25 }, { xPercent: 0, duration: FLIP }, 0);
      tl.fromTo('[data-left]', { autoAlpha: 0 }, { autoAlpha: 1, duration: FLIP * 0.4 }, FLIP * 0.5);
      tl.fromTo('[data-lhole]', { opacity: 0 }, { opacity: 0.85, duration: FLIP * 0.4 }, FLIP * 0.5);
      leaves.forEach((leaf, k) => {
        tl.to(leaf, { rotationY: -180, duration: FLIP }, k * (FLIP + GAP));
      });
      // closing: the back cover comes over, the book slides back to the centre
      const close = (L - 1) * (FLIP + GAP);
      tl.to('[data-book]', { xPercent: 25, duration: FLIP }, close);
      tl.to('[data-right]', { autoAlpha: 0, duration: FLIP * 0.4 }, close + FLIP * 0.5);
      tl.to('[data-rhole]', { opacity: 0, duration: FLIP * 0.4 }, close + FLIP * 0.5);
      tl.pause();
      tlRef.current = tl;

      /*
       * One gesture, one page. The book pins at the top of the screen; while pinned the page scroll
       * is held and each wheel/trackpad/touch gesture (or arrow key) plays the timeline to the next
       * resting state. Past the closed back cover (or before the front cover) the page scrolls on.
       */
      // resting states: 0 = closed front cover, s = s leaves turned, L = closed back cover
      const at = (st: number) => (st <= 0 ? 0 : (st - 1) * (FLIP + GAP) + FLIP);
      let state = 0;
      let busy = false;
      let lastEvent = 0;

      const playTo = (target: number, duration = 0.95) => {
        busy = true;
        state = target;
        tl.tweenTo(at(target), {
          duration,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (bar.current) bar.current.style.transform = `scaleX(${tl.time() / at(L)})`;
          },
          onComplete: () => {
            busy = false;
          },
        });
      };

      const step = (dir: 1 | -1) => {
        if (busy) return;
        const target = state + dir;
        if (target < 0 || target > L) {
          intent.disable(); // hand scrolling back to the page
          return;
        }
        playTo(target);
      };

      // a new gesture starts when the input stream has been quiet for a moment, so a trackpad's
      // momentum tail or a fast wheel spin still counts as a single page
      const newGesture = () => {
        const now = performance.now();
        const fresh = now - lastEvent > 180;
        lastEvent = now;
        return fresh;
      };

      const onKey = (e: KeyboardEvent) => {
        if (e.target instanceof HTMLElement && e.target.closest('input, textarea')) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const back = ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
        const next = !back && ['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key);
        if (!back && !next) return;
        e.preventDefault();
        step(back ? -1 : 1);
      };

      const intent = ScrollTrigger.observe({
        type: 'wheel,touch',
        wheelSpeed: -1,
        tolerance: 8,
        preventDefault: true,
        onUp: () => newGesture() && step(1), // wheel down / finger up → next page
        onDown: () => newGesture() && step(-1),
        onEnable(self) {
          lenis?.stop();
          const saved = self.scrollY();
          const hold = () => self.scrollY(saved);
          (self as unknown as { _hold: () => void })._hold = hold;
          document.addEventListener('scroll', hold, { passive: false });
          window.addEventListener('keydown', onKey);
          lastEvent = performance.now(); // the gesture that brought us here doesn't also turn a page
        },
        onDisable(self) {
          document.removeEventListener('scroll', (self as unknown as { _hold: () => void })._hold);
          window.removeEventListener('keydown', onKey);
          lenis?.start();
        },
      });
      intent.disable();
      intentRef.current = intent;
      goRef.current = (target: number) => {
        if (busy || target === state) return;
        playTo(target, Math.min(2.4, 0.45 + 0.25 * Math.abs(target - state)));
      };

      stRef.current = ScrollTrigger.create({
        trigger: pin.current,
        start: 'top top',
        end: '+=200',
        pin: true,
        onEnter: self => {
          if (intent.isEnabled) return;
          self.scroll(self.start + 1);
          intent.enable();
        },
        onEnterBack: self => {
          if (intent.isEnabled) return;
          self.scroll(self.end - 1);
          intent.enable();
        },
      });

      // in-page links (nav, "Start a project") must release the hold before they scroll
      const releaseOnAnchor = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest?.('a[href^="#"]')) intent.disable();
      };
      document.addEventListener('click', releaseOnAnchor, true);
      setZ();

      return () => {
        document.removeEventListener('click', releaseOnAnchor, true);
        intent.kill();
      };
    },
    { scope: pin }
  );

  // contents page: turn straight to a project's spread
  const jump = (k: number) => goRef.current(k + 2);

  const frontOf = (k: number) =>
    k === 0 ? <FrontCover /> : k === 1 ? <CoverPage /> : <ImagePage p={projects[k - 2]} i={k - 2} />;
  const backOf = (k: number) =>
    k === 0 ? <IndexPage onJump={jump} /> : k === L - 1 ? <BackCover /> : <TextPage p={projects[k - 1]} i={k - 1} />;

  return (
    <div ref={pin} className="relative flex h-[100svh] flex-col items-center justify-center gap-6 overflow-hidden px-6 pt-14">
      {/* the book lies on a wooden desk under a warm lamp */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src={asset('img/desk_wood.webp')} alt="" decoding="async" className="size-full object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,rgb(255_214_160/0.28),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(20_10_4/0.55)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.15)_30%,rgb(0_0_0/0.75)_100%)]" />
      </div>
      <div
        data-book
        className="relative"
        style={{ width: 'min(1240px, 94vw, calc((100svh - 9rem) * 1.6))', aspectRatio: '1.6', perspective: '2800px' }}
      >
        {/* book block shadow + page edges: right half always, left half once it opens */}
        <div data-right className="absolute inset-y-0 right-0 w-1/2">
          <div className="absolute inset-y-0 right-0 w-[calc(100%-14px)] rounded-[6px] shadow-[0_35px_60px_-15px_rgb(0_0_0/0.7),0_8px_18px_-6px_rgb(0_0_0/0.5)]" />
          <div className="absolute -bottom-[6px] right-[1.2%] h-3 w-[calc(100%-14px)] rounded-b-md bg-[repeating-linear-gradient(0deg,#e8e2d4_0_1px,#f6f2e9_1px_3px)] shadow-sm" />
        </div>
        <div data-left className="invisible absolute inset-y-0 left-0 w-1/2">
          <div className="absolute inset-y-0 left-0 w-[calc(100%-14px)] rounded-[6px] shadow-[0_35px_60px_-15px_rgb(0_0_0/0.7),0_8px_18px_-6px_rgb(0_0_0/0.5)]" />
          <div className="absolute -bottom-[6px] left-[1.2%] h-3 w-[calc(100%-14px)] rounded-b-md bg-[repeating-linear-gradient(0deg,#e8e2d4_0_1px,#f6f2e9_1px_3px)] shadow-sm" />
        </div>

        {curling !== null && (
          <div
            key={`curl-${curling}`}
            data-curl={curling}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 [transform-style:preserve-3d]"
            style={{ width: PAGE_W }}
          >
            <Strip j={0} front={frontOf(curling)} back={backOf(curling)} />
          </div>
        )}

        {Array.from({ length: L }, (_, k) => (
          <div
            key={k}
            data-leaf
            className="absolute inset-y-0 right-0 [transform-style:preserve-3d]"
            style={{ width: PAGE_W, transformOrigin: `-${GUTTER}px 50%`, zIndex: L + 2 - k }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[6px] [backface-visibility:hidden]">
              {frontOf(k)}
              <span data-shade className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent opacity-0" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-[6px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              {backOf(k)}
              <span data-shade className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent opacity-0" />
            </div>
          </div>
        ))}

        <SpiralBinding />
      </div>

      <div className="relative z-10 flex w-[min(1240px,94vw)] items-center gap-4 font-mono text-xs uppercase tracking-wider text-[#f6eee2] [text-shadow:0_1px_2px_rgb(0_0_0/0.6)]">
        <span ref={label} className="w-80 truncate">Cover</span>
        <span className="relative h-px flex-1 overflow-hidden bg-white/25">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </span>
        <span>Scroll to turn a page · {pad(n)} projects</span>
      </div>
    </div>
  );
}

/* ---------- small screens: sticky card stack ---------- */

export function WorkList() {
  const wrap = useRef<HTMLDivElement>(null);

  // stacking: each card pins near the top and the one underneath shrinks and dims as the next slides over it
  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-mcard]');
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const st = { trigger: next, start: 'top bottom', end: 'top 15%', scrub: 0.5 };
          gsap.fromTo(card, { scale: 1 }, { scale: 0.9 + i * 0.006, ease: 'none', scrollTrigger: st });
          gsap.fromTo(card.querySelector('[data-dim]'), { opacity: 0 }, { opacity: 0.3, ease: 'none', scrollTrigger: { ...st } });
        });
      });
      return () => mm.revert();
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className="flex flex-col gap-[38svh] pb-[10svh]">
      {projects.map((p, i) => (
        <article
          key={i}
          data-mcard
          className="sticky origin-top overflow-hidden rounded-2xl will-change-transform shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)]"
          style={{ background: p.tone, color: p.ink, top: `calc(4.5rem + ${i * 8}px)` }}
        >
          <div className="aspect-[16/9] max-h-[30svh] w-full">
            <Visual p={p} rounded={false} panel={false} />
          </div>
          <span data-dim className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
          <div className="p-5 sm:p-8">
            <p className="flex justify-between font-mono text-[11px] uppercase tracking-wider opacity-70">
              <span>{pad(i + 1)} / {pad(n)} · {p.kind}</span>
              <span>{p.status}</span>
            </p>
            <h3 className="display mt-3 text-[clamp(2rem,8.5vw,3.5rem)] font-extrabold">{p.name}</h3>
            <p className="mt-3 text-[15px] leading-snug opacity-90">{p.oneLiner}</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {p.stats.map(s => (
                <div key={s.label} className="border-t border-current/25 pt-2">
                  <dd className="display text-lg font-bold">{s.value}</dd>
                  <dt className="mt-0.5 text-[12px] leading-tight opacity-70">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-5">
              <Links p={p} compact />
            </div>
          </div>
        </article>
      ))}
      {/* last card: the back cover, same as the book */}
      <article
        data-mcard
        className="sticky h-[min(72svh,560px)] origin-top overflow-hidden rounded-2xl shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)]"
        style={{ top: `calc(4.5rem + ${n * 8}px)` }}
      >
        <BackCover card />
      </article>
    </div>
  );
}
