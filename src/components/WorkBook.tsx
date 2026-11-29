import { useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import { Arrow } from './Icons';
import { lenis, touchEnd } from './useSmoothScroll';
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
/* project photos load eagerly: inside sticky, scaled cards some mobile browsers never start lazy images */
function Visual({ p, rounded = true, panel = true, zoom = false }: { p: Project; rounded?: boolean; panel?: boolean; zoom?: boolean }) {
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
      {p.contain ? (
        <>
          {/* branded artwork: show all of it, and fill the rest of the page with a soft blur of the same image */}
          <img src={asset(p.image)} alt="" aria-hidden decoding="async" className="absolute inset-0 size-full scale-125 object-cover opacity-80 blur-2xl" />
          <img src={asset(p.image)} alt={p.imageAlt} decoding="async" className={`absolute inset-0 size-full object-contain drop-shadow-[0_12px_30px_rgb(0_0_0/0.35)] ${zoom ? 'scale-[1.08]' : ''}`} />
        </>
      ) : (
        <img src={asset(p.image)} alt={p.imageAlt} decoding="async" className={`absolute inset-0 size-full object-cover ${zoom ? 'scale-[1.14]' : ''}`} />
      )}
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
      {p.badge && (
        <span className="mt-[5%] inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e4471c] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
          <span className="size-1.5 rounded-full bg-white" /> {p.badge}
        </span>
      )}
      <h3 className={`display text-[clamp(2.2rem,3.6vw,3.8rem)] font-extrabold ${p.badge ? 'mt-3' : 'mt-[6%]'}`}>{p.name}</h3>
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
              data-jump={k}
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

/** half the gap between the two pages, where the spiral sits */
const GUTTER = 14;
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
const COLLAGE: { src: string; alt: string; at: [number, number, number, number]; fit?: string; bg?: string }[] = [
  { src: 'img/mahaurja_erp_plant.webp', alt: 'Mahaurja biomass plant', at: [1, 1, 4, 3] },
  { src: 'img/petricor_brand.webp', alt: 'Petricor herbal extracts', at: [5, 1, 2, 2] },
  { src: 'img/agriverse_brand.webp', alt: 'Dharaa mulching sheets', at: [5, 3, 2, 2] },
  { src: 'img/gocanteen_brand.webp', alt: 'GoCanteen', at: [1, 4, 2, 2], fit: 'object-cover object-left' },
  { src: 'img/kirtee_lighting.webp', alt: 'Architectural lighting', at: [3, 4, 2, 3] },
  { src: 'img/bhavna_brand.webp', alt: 'Bhawna Arts', at: [5, 5, 2, 2], fit: 'object-contain p-1', bg: '#fbf3e7' },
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
            style={{ gridColumn: `${c.at[0]} / span ${c.at[2]}`, gridRow: `${c.at[1]} / span ${c.at[3]}`, background: c.bg }}
          >
            <img src={asset(c.src)} alt={c.alt} className={`size-full ${c.fit ?? 'object-cover'}`} />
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
 * Desktop book, turned by StPageFlip (page-flip, ~10 KB): real paper bending, soft shadows,
 * hard covers, and the page corner can also be dragged with the mouse.
 *
 * Pages: [front cover] [contents | selected work] [text 1 | photo 1] … [text n | photo n] [back cover]
 * While a cover is shut the book is shifted by half a page so the closed book sits centred.
 *
 * One gesture, one page: the book pins at the top of the screen and holds the page scroll; each
 * wheel notch / trackpad swipe / arrow key turns exactly one page. Past either cover the page scrolls on.
 */
export function WorkBook() {
  const pin = useRef<HTMLDivElement>(null);
  const bookEl = useRef<HTMLDivElement>(null);
  const srcEl = useRef<HTMLDivElement>(null);
  const spiralSrcEl = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const flipRef = useRef<PageFlip | null>(null);

  useGSAP(
    () => {
      const root = pin.current;
      const el = bookEl.current;
      const src = srcEl.current;
      if (!root || !el || !src) return;

      // StPageFlip takes ownership of (and on destroy removes) its pages, so it gets its own host
      // with copies of the React-rendered pages instead of React's DOM
      const host = document.createElement('div');
      el.appendChild(host);
      const pages = Array.from(src.children).map(node => node.cloneNode(true) as HTMLElement);
      pages.forEach(pg => host.appendChild(pg));
      // copies have no React handlers: contents entries jump via a delegated listener
      const onHostClick = (e: MouseEvent) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>('[data-jump]');
        if (t) flipRef.current?.flip(3 + 2 * Number(t.dataset.jump));
      };
      host.addEventListener('click', onHostClick);

      const pageW = 620;
      const pageH = Math.round(pageW / 0.8);
      const pf = new PageFlip(host, {
        width: pageW,
        height: pageH,
        size: 'stretch',
        minWidth: 280,
        maxWidth: 620,
        minHeight: 350,
        maxHeight: 775,
        showCover: true,
        usePortrait: false,
        drawShadow: true,
        maxShadowOpacity: 0.55,
        flippingTime: 950,
        mobileScrollSupport: false,
        useMouseEvents: true,
        showPageCorners: true,
        disableFlipByClick: true, // clicks go to links; drag a corner to turn by hand
        clickEventForward: true,
        startZIndex: 1,
      });
      pf.loadFromHTML(pages);
      flipRef.current = pf;

      // the spiral lives inside the flipbook's own stacking: above resting pages (z 2) and the
      // page being uncovered (z 4), but under the page that is turning (z 6) — so a turning page
      // sweeps over the rings instead of sliding underneath them
      const spiralSrc = spiralSrcEl.current?.firstElementChild;
      const block = host.querySelector<HTMLElement>('.stf__block');
      if (spiralSrc && block) {
        const spiral = spiralSrc.cloneNode(true) as HTMLElement;
        spiral.querySelectorAll('[id]').forEach(node => {
          const id = node.id;
          node.id = `${id}-live`;
          spiral.querySelectorAll(`[stroke="url(#${id})"]`).forEach(u => u.setAttribute('stroke', `url(#${id}-live)`));
        });
        spiral.style.zIndex = '5';
        block.appendChild(spiral);
      }
      const count = pf.getPageCount();

      // label, progress and the closed/open position for a given page index
      const show = (idx: number) => {
        const closed = idx <= 0 ? 'front' : idx >= count - 1 ? 'back' : 'open';
        root.dataset.closed = closed;
        if (label.current) {
          label.current.textContent =
            closed === 'front'
              ? 'Cover'
              : closed === 'back'
                ? 'The end'
                : idx < 3
                  ? 'Contents'
                  : `${pad((idx - 3) / 2 + 1)} / ${pad(n)} · ${projects[(idx - 3) / 2]?.name ?? ''}`;
        }
        if (bar.current) bar.current.style.transform = `scaleX(${idx / (count - 1)})`;
      };
      show(0);

      let busy = false;
      pf.on('flip', e => show(e.data));
      pf.on('changeState', e => {
        busy = e.data !== 'read';
      });

      // where a turn will land, so the book can start sliding with the page
      const landing = (dir: 1 | -1) => {
        const idx = pf.getCurrentPageIndex();
        if (dir > 0) return idx === 0 ? 1 : Math.min(count - 1, idx + 2);
        return idx >= count - 1 ? count - 3 : Math.max(0, idx - 2);
      };

      const step = (dir: 1 | -1) => {
        if (busy) return;
        const idx = pf.getCurrentPageIndex();
        if ((dir < 0 && idx <= 0) || (dir > 0 && idx >= count - 1)) {
          intent.disable(); // past a cover: hand scrolling back to the page
          return;
        }
        busy = true;
        show(landing(dir));
        if (dir > 0) pf.flipNext();
        else pf.flipPrev();
      };

      // a new gesture starts when the input stream has been quiet for a moment, so a trackpad's
      // momentum tail or a fast wheel spin still counts as one page
      let lastEvent = 0;
      const newGesture = () => {
        const now = performance.now();
        const fresh = now - lastEvent > 220;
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

      let passingUntil = 0; // set when an in-page link is clicked, see releaseOnAnchor
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: '+=200',
        pin: true,
        onEnter: self => {
          if (intent.isEnabled || performance.now() < passingUntil) return;
          self.scroll(self.start + 1);
          intent.enable();
        },
        onEnterBack: self => {
          if (intent.isEnabled || performance.now() < passingUntil) return;
          self.scroll(self.end - 1);
          intent.enable();
        },
      });

      // in-page links (nav, "Start a project") release the hold, and the book lets the
      // smooth scroll to that section pass straight through instead of catching it
      const releaseOnAnchor = (e: MouseEvent) => {
        const t = (e.target as HTMLElement).closest?.('a[href^="#"], [data-pass-through]');
        if (!t) return;
        intent.disable();
        // long enough for the slowest in-page glide (Back to top from the very bottom)
        passingUntil = performance.now() + (t.hasAttribute('data-pass-through') ? 3600 : 2200);
      };
      document.addEventListener('click', releaseOnAnchor, true);

      return () => {
        document.removeEventListener('click', releaseOnAnchor, true);
        intent.kill();
        host.removeEventListener('click', onHostClick);
        try {
          pf.destroy(); // removes the host and its copied pages
        } catch {
          host.remove();
        }
        flipRef.current = null;
      };
    },
    { scope: pin }
  );

  // contents page: turn straight to a project's spread
  const jump = (k: number) => flipRef.current?.flip(3 + 2 * k);

  // side: which half of a spread the page sits on, for the paper-curve shading at the spine
  const page = (content: ReactNode, key: string, side: 'left' | 'right' | 'cover' = 'cover') => (
    <div key={key} className="book-page" data-density={side === 'cover' ? 'hard' : 'soft'}>
      <div className={`relative size-full overflow-hidden ${side === 'cover' ? '' : `pg-${side}`}`}>{content}</div>
    </div>
  );

  return (
    <div ref={pin} data-closed="front" className="book-stage relative flex h-[100svh] flex-col items-center justify-center gap-6 overflow-hidden px-6 pt-14">
      {/* the book lies on a wooden desk under a warm lamp */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src={asset('img/desk_wood_light.webp')} alt="" decoding="async" className="size-full object-cover dark:hidden" />
        <img src={asset('img/desk_wood_dark.webp')} alt="" decoding="async" className="hidden size-full object-cover dark:block" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,rgb(255_236_205/0.3),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,rgb(255_214_160/0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(40_30_20/0.35)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(0_0_0/0.6)_100%)]" />
      </div>

      <div className="book-shift relative" style={{ width: 'min(1240px, 94vw, calc((100svh - 9rem) * 1.6))' }}>
        {/* what the book rests on: its shadow on the desk and the edges of the pages below */}
        <div aria-hidden className="book-bed">
          <span className="book-bed-left" />
          <span className="book-bed-right" />
        </div>
        <div ref={bookEl} className="book-flip" />
        {/* React renders the pages here; StPageFlip works on copies (see above) */}
        <div ref={srcEl} hidden>
          {page(<FrontCover />, 'front')}
          {page(<IndexPage onJump={jump} />, 'contents', 'left')}
          {page(<CoverPage />, 'selected', 'right')}
          {projects.flatMap((p, i) => [page(<TextPage p={p} i={i} />, `t-${p.slug}`, 'left'), page(<ImagePage p={p} i={i} />, `i-${p.slug}`, 'right')])}
          {page(<BackCover />, 'back')}
        </div>
        {/* copied into the flipbook on init (see above) */}
        <div ref={spiralSrcEl} hidden>
          <SpiralBinding />
        </div>
      </div>

      <div className="relative z-10 flex w-[min(1240px,94vw)] items-center gap-4 font-mono text-xs uppercase tracking-wider text-[#f6eee2] [text-shadow:0_1px_2px_rgb(0_0_0/0.6)]">
        <span ref={label} className="w-80 truncate">Cover</span>
        <span className="relative h-px flex-1 overflow-hidden bg-white/25">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700" />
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
          const st = { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true }; // follow every frame (60/90/120 Hz)
          gsap.fromTo(card, { scale: 1 }, { scale: 0.9 + i * 0.006, ease: 'none', force3D: true, scrollTrigger: st });
          gsap.fromTo(card.querySelector('[data-dim]'), { opacity: 0 }, { opacity: 0.3, ease: 'none', force3D: true, scrollTrigger: { ...st } });
        });
      });
      // one swipe = one whole card: when a swipe ends inside the stack, glide to the next card's resting
      // spot in the swipe direction (never further), instead of the generic momentum glide
      const el = wrap.current;
      if (!el) return () => mm.revert();
      const rests = () => {
        const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
        let y = el.getBoundingClientRect().top + window.scrollY;
        return cards.map(c => {
          const r = y - (parseFloat(getComputedStyle(c).top) || 0);
          y += c.offsetHeight + gap;
          return Math.round(r);
        });
      };
      let startY = 0;
      let startScroll = 0;
      const onStart = (e: TouchEvent) => {
        startY = e.touches[0].clientY;
        startScroll = window.scrollY;
      };
      const onEnd = (e: TouchEvent) => {
        const moved = startY - (e.changedTouches[0]?.clientY ?? startY); // > 0: finger went up (scroll down)
        if (Math.abs(moved) < 24) return;
        const at = rests();
        const first = at[0];
        const last = at[at.length - 1];
        const now = window.scrollY;
        const vh = window.innerHeight;
        let target: number | undefined;
        if (moved > 0 && now >= first - vh * 0.7 && now < last - 2) {
          // the next resting spot after where this swipe started (so a long drag still moves one card)
          target = at.find(t => t > startScroll + 40);
        } else if (moved < 0 && now > first + 2 && now <= last + vh * 0.5) {
          target = [...at].reverse().find(t => t < startScroll - 40);
        }
        if (target === undefined) return;
        touchEnd.handled = true;
        const to = target;
        // after Lenis' own touch-end handling, which would otherwise override this glide
        setTimeout(() => {
          if (lenis) lenis.scrollTo(to, { duration: 0.85, easing: t => 1 - Math.pow(1 - t, 4) });
          else window.scrollTo({ top: to, behavior: 'smooth' });
        }, 0);
      };
      // capture phase so this runs before the generic glide listener
      window.addEventListener('touchstart', onStart, { passive: true, capture: true });
      window.addEventListener('touchend', onEnd, { passive: true, capture: true });
      return () => {
        window.removeEventListener('touchstart', onStart, { capture: true });
        window.removeEventListener('touchend', onEnd, { capture: true });
        mm.revert();
      };
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className="flex flex-col gap-[38svh] pb-[10svh]">
      {/* first card: the front cover, same as the book */}
      <article
        data-mcard
        className="sticky h-[min(72svh,560px)] origin-top overflow-hidden rounded-2xl shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)] [backface-visibility:hidden] will-change-transform"
        style={{ top: 'calc(4.5rem - 8px)' }}
      >
        <FrontCover />
        <span data-dim className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
      </article>
      {projects.map((p, i) => (
        <article
          key={i}
          data-mcard
          className="sticky origin-top overflow-hidden rounded-2xl shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)] [backface-visibility:hidden] will-change-transform"
          style={{ background: p.tone, color: p.ink, top: `calc(4.5rem + ${i * 8}px)` }}
        >
          <div className="h-[36svh] min-h-[220px] w-full">
            <Visual p={p} rounded={false} panel={false} zoom />
          </div>
          <span data-dim className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
          <div className="flex min-h-[42svh] flex-col p-6 sm:p-8">
            <p className="flex justify-between gap-3 font-mono text-[11px] uppercase tracking-wider opacity-70">
              <span className="truncate">{pad(i + 1)} / {pad(n)} · {p.kind}</span>
              <span className="shrink-0">{p.status}</span>
            </p>
            {p.badge && (
              <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white shadow-[0_4px_14px_-4px_rgb(228_71_28/0.7)]">
                <span className="size-1.5 rounded-full bg-white" /> {p.badge}
              </span>
            )}
            <h3 className="display mt-3 text-[clamp(2rem,8.5vw,3.5rem)] font-extrabold">{p.name}</h3>
            <p className="mt-3 text-base leading-snug opacity-90">{p.oneLiner}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4">
              {p.stats.map(s => (
                <div key={s.label} className="border-t border-current/25 pt-2">
                  <dd className="display text-lg font-bold">{s.value}</dd>
                  <dt className="mt-0.5 text-[12px] leading-tight opacity-70">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-6">
              <Links p={p} compact />
            </div>
          </div>
        </article>
      ))}
      {/* last card: the back cover, same as the book */}
      <article
        data-mcard
        className="sticky h-[min(72svh,560px)] origin-top overflow-hidden rounded-2xl shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.45)] [backface-visibility:hidden] will-change-transform"
        style={{ top: `calc(4.5rem + ${n * 8}px)` }}
      >
        <BackCover card />
      </article>
    </div>
  );
}
