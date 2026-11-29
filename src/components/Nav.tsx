import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import Clock from './Clock';

type Item = { label: string; href: string };

export default function Nav({ items, home = '#top' }: { items: Item[]; home?: string }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(h => (y > 300 && y > last + 4 ? true : y < last - 4 ? false : h));
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !open ? '-translate-y-full' : ''}`}
    >
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 transition-colors duration-300 sm:px-8 ${
          scrolled ? 'bg-paper/95 shadow-[0_1px_0_var(--rule)]' : ''
        }`}
      >
        <a href={home} className="group flex items-center gap-2" aria-label="Aayush Sharma — home">
          <span className="display grid size-9 place-items-center rounded-full bg-ink text-[15px] text-paper transition-transform duration-500 group-hover:rotate-[360deg]">
            as
          </span>
          <span className="hidden text-sm font-medium sm:inline">Aayush Sharma</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {items.map((it, i) => (
            <a key={it.href} href={it.href} className="label link-u text-ink-2 hover:text-ink">
              <span className="text-accent">0{i + 1}</span> {it.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Clock className="label hidden text-muted lg:inline" />
          <ThemeToggle />
          <button
            className="label rounded-full border border-rule px-3 py-1.5 md:hidden"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-y border-rule bg-paper px-4 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {items.map((it, i) => (
            <a
              key={it.href}
              href={it.href}
              onClick={() => setOpen(false)}
              className="display flex items-baseline gap-3 border-b border-rule py-3 text-4xl"
            >
              <span className="label text-accent">0{i + 1}</span>
              {it.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
