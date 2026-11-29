import { useRef } from 'react';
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

function BackCover() {
  return (
    <div className="relative flex size-full flex-col justify-between bg-[#1b1a17] p-[9%] text-[#f3efe6]">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Aayush Sharma · Work 2025–26</p>
      <div>
        <p className="display text-[clamp(2.6rem,5vw,5rem)] font-extrabold">
          Your project
          <br />
          could be
          <br />
          <span className="text-[#ff6a3d]">page 24.</span>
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
  const L = n + 2; // leaves, including the back cover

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
        leaves.forEach((leaf, k) => {
          const v = k >= lastDone && k <= firstIdle ? 'visible' : 'hidden';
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
      tl.to({}, { duration: GAP * 2 }); // rest on the closed book
      tlRef.current = tl;

      stRef.current = ScrollTrigger.create({
        trigger: pin.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 0.75 * L}`,
        pin: true,
        scrub: 0.25,
        animation: tl,
        onUpdate: self => {
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      });
      setZ();
    },
    { scope: pin }
  );

  const jump = (k: number) => {
    const st = stRef.current;
    const tl = tlRef.current;
    if (!st || !tl) return;
    const t = ((k + 1) * (FLIP + GAP) + FLIP) / tl.duration();
    const y = st.start + (st.end - st.start) * t + 2;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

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

        {Array.from({ length: L }, (_, k) => (
          <div
            key={k}
            data-leaf
            className="absolute inset-y-0 right-0 [transform-style:preserve-3d]"
            style={{ width: PAGE_W, transformOrigin: `-${GUTTER}px 50%`, zIndex: L + 2 - k }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[6px] [backface-visibility:hidden]">
              {k === 0 ? <FrontCover /> : k === 1 ? <CoverPage /> : <ImagePage p={projects[k - 2]} i={k - 2} />}
              <span data-shade className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent opacity-0" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-[6px] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              {k === 0 ? <IndexPage onJump={jump} /> : k === L - 1 ? <BackCover /> : <TextPage p={projects[k - 1]} i={k - 1} />}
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
        <span>Scroll ↓ · {pad(n)} projects</span>
      </div>
    </div>
  );
}

/* ---------- small screens: card stack ---------- */

/*
 * The stack pins once it reaches the top of the screen. While pinned, each swipe (or wheel notch)
 * moves exactly one card — page scrolling is held still, so a fast flick can't skip cards.
 * Swiping past the last card (a back cover, like the book) or before the first lets the page scroll on.
 */
export function WorkList() {
  const stage = useRef<HTMLDivElement>(null);
  const observer = useRef<Observer | null>(null);

  useGSAP(
    () => {
      const el = stage.current;
      if (!el) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-mcard]');
      const dims = cards.map(c => c.querySelector('[data-dim]'));
      const last = cards.length - 1;
      const below = () => window.innerHeight;
      let index = 0;
      let animating = false;
      let usedThisTouch = false; // one card per finger-down, however long the drag

      gsap.set(cards.slice(1), { y: below });

      const go = (to: number) => {
        if (animating) return;
        if (to < 0 || to > last) {
          // past either end: hand scrolling back to the page
          intent.disable();
          return;
        }
        animating = true;
        const fwd = to > index;
        const tl = gsap.timeline({
          defaults: { duration: 0.65, ease: 'power3.out' },
          onComplete: () => {
            // a short pause so the tail of a wheel flick doesn't trigger the next card
            gsap.delayedCall(0.18, () => (animating = false));
          },
        });
        if (fwd) {
          tl.to(cards[to], { y: 0 }, 0)
            .to(cards[index], { scale: 0.92, y: -10 }, 0)
            .to(dims[index], { opacity: 0.35 }, 0);
        } else {
          tl.to(cards[index], { y: below(), ease: 'power3.in', duration: 0.55 }, 0)
            .to(cards[to], { scale: 1, y: 0 }, 0.1)
            .to(dims[to], { opacity: 0 }, 0.1);
        }
        index = to;
      };

      const step = (self: Observer, dir: 1 | -1) => {
        const touch = self.event?.type.startsWith('touch') || self.event?.type.startsWith('pointer');
        if (touch) {
          if (usedThisTouch) return;
          usedThisTouch = true;
        }
        go(index + dir);
      };

      const intent = ScrollTrigger.observe({
        type: 'wheel,touch',
        wheelSpeed: -1,
        tolerance: 12,
        preventDefault: true,
        onPress: () => {
          usedThisTouch = false;
        },
        onUp: self => step(self, 1), // finger moves up → next card
        onDown: self => step(self, -1),
        onEnable(self) {
          lenis?.stop();
          const saved = self.scrollY();
          const hold = () => self.scrollY(saved);
          (self as Observer & { _hold?: () => void })._hold = hold;
          document.addEventListener('scroll', hold, { passive: false });
        },
        onDisable(self) {
          const hold = (self as Observer & { _hold?: () => void })._hold;
          if (hold) document.removeEventListener('scroll', hold);
          lenis?.start();
        },
      });
      intent.disable();
      observer.current = intent;

      ScrollTrigger.create({
        trigger: el,
        pin: true,
        start: 'top top',
        end: '+=160',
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

      return () => intent.kill();
    },
    { scope: stage }
  );

  // an in-page link (e.g. "Start a project" → #contact) must release the scroll lock first
  const release = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a[href^="#"]')) observer.current?.disable();
  };

  const card = 'absolute inset-x-3 top-16 origin-top overflow-hidden rounded-2xl shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)] will-change-transform sm:inset-x-8';

  return (
    <div ref={stage} onClickCapture={release} className="relative h-[100svh] overflow-hidden">
      {projects.map((p, i) => (
        <article key={i} data-mcard className={card} style={{ background: p.tone, color: p.ink, zIndex: i + 1 }}>
          <div className="aspect-[16/9] max-h-[26svh] w-full">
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
      <article data-mcard className={`${card} h-[min(72svh,560px)]`} style={{ zIndex: n + 1 }}>
        <BackCover />
        <span data-dim className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
      </article>
      <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Swipe for the next one
      </p>
    </div>
  );
}
