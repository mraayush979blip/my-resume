import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import ThemeToggle from './ThemeToggle';

type Item = { label: string; href: string };

const spring = { type: 'spring', stiffness: 420, damping: 34 } as const;

/** which in-page section is in the middle of the screen */
function useActiveSection(items: Item[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = items.map(i => i.href).filter(h => h.startsWith('#'));
    const els = ids.map(h => document.querySelector(h)).filter(Boolean) as Element[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return active;
}

export default function Nav({ items: sectionItems, home = '#top' }: { items: Item[]; home?: string }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const items = useMemo(() => [{ label: 'Home', href: home }, ...sectionItems], [home, sectionItems]);
  const active = useActiveSection(items);
  const pill = hover ?? active;

  // hide while scrolling down, come back on the way up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(h => (y > 300 && y > last + 4 ? true : y < last - 4 ? false : h));
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
    {/* theme switch floats in the top-right corner, independent of the hiding header */}
    <ThemeToggle />
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden && !open ? -90 : 0, opacity: 1 }}
      transition={{ ...spring, opacity: { duration: 0.4 } }}
      className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-start md:justify-center">
        <button
          className="pointer-events-auto rounded-full border border-rule bg-paper/95 px-4 py-2 text-sm font-medium shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)] md:hidden"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHover(null)}
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-rule bg-paper/95 p-1 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)] md:flex"
        >
          {items.map(it => {
            const on = pill === it.href;
            return (
              <a
                key={it.href}
                href={it.href}
                onMouseEnter={() => setHover(it.href)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${on ? 'text-paper' : 'text-ink-2 hover:text-ink'}`}
              >
                {on && <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
                <span className="relative">{it.label}</span>
              </a>
            );
          })}
        </nav>

      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto mx-auto mt-3 max-w-[1400px] overflow-hidden rounded-3xl border border-rule bg-paper p-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] md:hidden"
          >
            {items.map((it, i) => (
              <motion.a
                key={it.href}
                href={it.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
                className={`display block rounded-2xl px-4 py-3 text-4xl ${active === it.href ? 'bg-ink text-paper' : ''}`}
              >
                {it.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
