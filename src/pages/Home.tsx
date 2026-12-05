import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

import SplitText from '../components/reactbits/SplitText';
import ScrollReveal from '../components/reactbits/ScrollReveal';
import CountUp from '../components/reactbits/CountUp';
import ScrollVelocity from '../components/reactbits/ScrollVelocity';
import Magnet from '../components/reactbits/Magnet';
import RotatingText from '../components/reactbits/RotatingText';
import ClickSpark from '../components/reactbits/ClickSpark';
import DecryptedText from '../components/reactbits/DecryptedText';

import Nav from '../components/Nav';
import { Arrow, GitHubIcon, LinkedInIcon } from '../components/Icons';
import { useSmoothScroll } from '../components/useSmoothScroll';
import { WorkBook, WorkList } from '../components/WorkBook';
import StudentWall from '../components/StudentWall';
import ThankYou from '../components/ThankYou';
import { asset, profile, projects } from '../data';


const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Students', href: '#students' },
  { label: 'Contact', href: '#contact' },
];

/* ---------- small building blocks ---------- */

function Reveal({ children, delay = 0, className = '', onLoad = false }: { children: ReactNode; delay?: number; className?: string; onLoad?: boolean }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      {...(onLoad ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' } })}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ n, label, children }: { n: string; label: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b border-rule pb-4 sm:mb-16">
      <p className="label text-muted">
        <span className="text-accent">{n}</span> — {label}
      </p>
      {children}
    </div>
  );
}

function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="marker">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden>
        <motion.path
          d="M2 13 C 40 5, 80 17, 120 9 S 180 7, 198 12"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: 'easeInOut' }}
        />
      </svg>
    </span>
  );
}

function Btn({ href, children, primary = false, external = false }: { href: string; children: ReactNode; primary?: boolean; external?: boolean }) {
  return (
    <Magnet padding={40} magnetStrength={4}>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
          primary ? 'bg-ink text-paper hover:bg-accent' : 'border border-ink/80 hover:bg-ink hover:text-paper'
        }`}
      >
        {children}
        <Arrow className="size-4 transition-transform duration-300 group-hover:rotate-45" />
      </a>
    </Magnet>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const photoR = useTransform(scrollYProgress, [0, 1], [-3, 4]);
  const nameX = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const wide = useIsDesktop();

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col px-4 pb-8 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col">
        <div className="relative flex-1">
          <motion.div style={wide ? { x: nameX } : undefined} className="relative z-10">
            <h1 className="display text-[clamp(4.2rem,17vw,16rem)] lg:text-[clamp(8rem,14.5vw,15rem)] font-extrabold">
              <SplitText text="Aayush" tag="span" splitType="chars" delay={45} duration={1.1} trigger="load" textAlign="left" mask hoverEffect="none" className="block" />
              <span className="flex items-end gap-[0.12em]">
                <SplitText text="Sharma" tag="span" splitType="chars" delay={45} duration={1.1} trigger="load" textAlign="left" mask className="block pl-[0.6em] sm:pl-[1em] lg:pl-[0.55em]" />
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring', stiffness: 300, damping: 12 }}
                  className="mb-[0.12em] inline-block size-[0.16em] rounded-full bg-accent"
                />
              </span>
            </h1>
          </motion.div>

          {/* pinned photo: tilts toward the cursor, can be picked up and tossed (it springs back to its pin) */}
          <motion.figure
            style={wide ? { y: photoY, rotate: photoR } : { rotate: -3 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-20 mx-auto mt-10 w-[min(78vw,340px)] [perspective:900px] lg:absolute lg:right-[2%] lg:top-[-4%] lg:mt-0 lg:w-[300px] xl:w-[340px]"
          >
            <Polaroid draggable={wide} />
          </motion.figure>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-6 lg:grid-cols-12 lg:items-end">
          <Reveal onLoad delay={0.6} className="lg:col-span-7">
            <p className="max-w-2xl text-xl leading-snug text-ink-2 sm:text-2xl">
              I build{' '}
              <RotatingText
                texts={['plant ERPs', 'industrial B2B platforms', 'export storefronts', 'campus software', 'EdTech people finish', 'secure-by-default apps']}
                rotationInterval={2400}
                staggerDuration={0.015}
                staggerFrom="first"
                splitBy="characters"
                mainClassName="inline-flex overflow-hidden rounded-md bg-accent px-2 text-white align-bottom"
                transition={{ type: 'spring', damping: 26, stiffness: 380 }}
              />{' '}
              for real clients — eleven shipped so far, from a plant ERP to a mehndi studio, while doing a B.Tech in CS & Cyber Security.
            </p>
          </Reveal>
          <Reveal onLoad delay={0.75} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Btn href="#work" primary>See the work</Btn>
            <Btn href="#contact">Get in touch</Btn>
          </Reveal>
        </div>

        <Reveal onLoad delay={0.9}>
          <dl className="mt-12 grid grid-cols-2 border-t border-rule sm:grid-cols-4">
            {[
              { n: 11, s: '', l: 'projects shipped' },
              { n: 350, s: '+', l: 'students on LevelOne' },
              { n: 2, s: '', l: 'college departments using Acro AMS' },
              { n: 53, s: 'K+', l: 'LinkedIn impressions' },
            ].map((it, i) => (
              <div key={it.l} className={`py-5 pr-4 ${i % 2 ? 'pl-4 sm:pl-6' : 'sm:pl-6'} ${i ? 'sm:border-l' : ''} border-rule ${i % 2 ? 'border-l' : ''}`}>
                <dt className="sr-only">{it.l}</dt>
                <dd className="display text-5xl font-bold sm:text-6xl">
                  <CountUp to={it.n} suffix={it.s} duration={2} trigger="view" />
                </dd>
                <p className="mt-2 text-sm text-muted">{it.l}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Polaroid({ draggable }: { draggable: boolean }) {
  const rx = useSpring(0, { stiffness: 220, damping: 18 });
  const ry = useSpring(0, { stiffness: 220, damping: 18 });
  const [wiggle, setWiggle] = useState(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      animate={wiggle ? { rotate: [0, -5, 4, -2, 0] } : undefined}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      key={wiggle}
      drag={draggable}
      dragSnapToOrigin
      dragElastic={0.55}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
      whileDrag={{ scale: 1.06, rotate: 6, cursor: 'grabbing', boxShadow: '0 40px 70px -25px rgb(0 0 0 / 0.45)' }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onTap={(e: PointerEvent) => {
        if (e.pointerType !== 'mouse') setWiggle(w => w + 1);
      }}
      className={`relative bg-[#fbfaf7] p-3 pb-12 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)] ${draggable ? 'cursor-grab' : ''}`}
    >
      <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
      <img
        src={asset('img/portrait.webp')}
        alt="Aayush Sharma"
        draggable={false}
        className="pointer-events-none aspect-[4/5] w-full object-cover object-[45%_20%] grayscale"
      />
      <figcaption className="absolute bottom-3 left-3 right-3 flex justify-between font-mono text-[11px] text-[#5a564d]">
        <span>Indore, MP</span>
        <span>’26</span>
      </figcaption>
    </motion.div>
  );
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-rule py-6" aria-hidden>
      <ScrollVelocity
        texts={['Next.js  ·  Supabase  ·  React 19  ·  Postgres RLS  ·  Gemini  ·  Razorpay  ·  ', 'Shipped, not just built  ·  Security from line one  ·  ']}
        velocity={40}
        numCopies={4}
        skewWithVelocity={0}
        outlineAlternate
        fontSize="clamp(2.4rem, 7vw, 6rem)"
        fontWeight={700}
        className="display px-3"
        color="var(--ink)"
      />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="px-4 pb-8 pt-24 sm:px-8 sm:pb-12 sm:pt-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead n="01" label="About" />
        <ScrollReveal
          baseOpacity={0.12}
          enableBlur={false}
          baseRotation={0}
          wordAnimationEnd="bottom 55%"
          textClassName="display !text-[clamp(1.9rem,4.6vw,4.2rem)] !leading-[1.08] !font-semibold tracking-tight"
          containerClassName="!my-0"
        >
          I'd rather ship than tinker. The things I've built are used by plant engineers, overseas buyers, hungry students, and professors who used to take attendance on paper.
        </ScrollReveal>

        <div className="mt-14 grid border-y border-rule sm:mt-20 sm:grid-cols-2">
          {[
            { k: 'Studying', v: profile.degree, d: profile.school },
            { k: 'Right now', v: profile.now, d: profile.nowDetail },
          ].map((f, i) => (
            <Reveal key={f.k} delay={i * 0.1} className={`py-8 sm:py-10 ${i ? 'border-t border-rule sm:border-l sm:border-t-0 sm:pl-10' : 'sm:pr-10'}`}>
              <p className="label mb-4 text-accent">{f.k}</p>
              <p className="display text-[clamp(1.7rem,3vw,2.6rem)] font-bold !leading-[1.05]">{f.v}</p>
              <p className="mt-4 max-w-xl text-lg leading-snug text-ink-2">{f.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function useIsDesktop() {
  const q = '(min-width: 1024px) and (min-height: 620px)';
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setOk(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return ok;
}

function Work() {
  const desktop = useIsDesktop();
  return (
    <section id="work" className="pb-24 pt-16 sm:pb-32 sm:pt-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionHead n="02" label="Selected work" />
        <h2 className="display mb-10 max-w-6xl text-[clamp(2.6rem,7vw,6.5rem)] font-extrabold">
          Eleven projects, <Underline>real clients</Underline>, no tutorials.
        </h2>
      </div>
      {desktop ? (
        <WorkBook />
      ) : (
        <div className="px-3 sm:px-8">
          <WorkList />
        </div>
      )}
    </section>
  );
}

function Students() {
  return (
    <section id="students" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionHead n="03" label="Students" />
      </div>
      <StudentWall />
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');
  const [flying, setFlying] = useState(0);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !email || !message) {
      setStatus('Fill in all three fields and I’ll get it.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    setFlying(f => f + 1);
    setStatus('Opening your mail app…');
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }, 650);
  };

  const field =
    'w-full border-0 border-b border-rule bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-muted focus:border-accent';

  return (
    <section id="contact" className="px-4 pb-16 pt-24 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead n="04" label="Contact" />
        <SplitText
          text="Got something that needs to ship?"
          tag="h2"
          splitType="words"
          delay={70}
          effect="rise"
          mask
          textAlign="left"
          className="display max-w-5xl text-[clamp(2.8rem,8vw,7.5rem)] font-extrabold"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-md text-lg text-ink-2">
              Internships, freelance builds, or a product idea you want to get off the ground. I reply within a day.
            </p>
            <a href={`mailto:${profile.email}`} className="group mt-8 inline-flex items-center gap-3 text-[clamp(1.3rem,3vw,2.2rem)] font-medium">
              <DecryptedText
                text={profile.email}
                animateOn="hover"
                speed={35}
                maxIterations={12}
                sequential
                revealDirection="start"
                className="link-u"
                encryptedClassName="text-accent"
              />
              <Arrow className="size-6 transition-transform group-hover:rotate-45" />
            </a>
            <div className="mt-10 flex gap-6 text-ink-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-2">
                <GitHubIcon className="size-4" /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-2">
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-6 lg:col-span-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="label text-muted">Name</span>
                <input name="name" autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="label text-muted">Email</span>
                <input name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" />
              </label>
            </div>
            <label className="block">
              <span className="label text-muted">What are we building?</span>
              <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="A few lines is plenty" />
            </label>
            <div className="flex items-center gap-5">
              <Magnet padding={30} magnetStrength={4}>
                <button type="submit" className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white transition-colors hover:bg-ink hover:text-paper">
                  Send message
                  <span className="relative inline-block size-4">
                    {/* on send, the arrow takes off along a curve and a fresh one drops back in */}
                    <motion.span
                      key={flying}
                      className="absolute inset-0"
                      initial={flying ? { x: -14, y: 14, opacity: 0 } : false}
                      animate={{ x: 0, y: 0, opacity: 1 }}
                      transition={{ delay: flying ? 0.55 : 0, duration: 0.35, ease: 'easeOut' }}
                    >
                      <Arrow className="size-4 transition-transform group-hover:rotate-45" />
                    </motion.span>
                    {flying > 0 && (
                      <motion.span
                        key={`plane-${flying}`}
                        aria-hidden
                        className="pointer-events-none absolute inset-0 text-accent"
                        initial={{ x: 0, y: 0, rotate: 45, opacity: 1, scale: 1 }}
                        animate={{ x: [0, 40, 140, 260], y: [0, -30, -110, -230], rotate: [45, 30, 20, 10], scale: [1, 1.6, 1.4, 0.8], opacity: [1, 1, 1, 0] }}
                        transition={{ duration: 0.9, ease: 'easeIn' }}
                      >
                        <Arrow className="size-4" />
                      </motion.span>
                    )}
                  </span>
                </button>
              </Magnet>
              <p role="status" aria-live="polite" className="text-sm text-muted">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />;
}

export default function Home() {
  useSmoothScroll();
  return (
    <ClickSpark sparkColor="#e4471c" sparkCount={9} sparkRadius={22} sparkSize={9}>
      <div className="grain min-h-screen">
        <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
          Skip to work
        </a>
        <ScrollBar />
        <Nav items={navItems} />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Work />
          <Students />
          <Contact />
          <ThankYou />
        </main>
      </div>
    </ClickSpark>
  );
}
