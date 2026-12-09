import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { NAV_LINKS, SERVICE_LINKS, CONTACT_INFO, SOCIAL_LINKS } from '../config/constants';
import { openInternshipPopup } from '../lib/internship';
import { LiveClock } from './ui/LiveClock';
import { LogoMark, Wordmark } from './ui/Brand';

const EASE = [0.7, 0, 0.2, 1] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
<<<<<<< HEAD
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 4 || y <= 200) {
        setHidden(y > last && y > 200);
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
=======
    let rafId: number | null = null;
    let lastScrolled = false;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const scrolled = window.scrollY > 20;
        if (scrolled !== lastScrolled) {
          lastScrolled = scrolled;
          setIsScrolled(scrolled);
        }
        rafId = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
    };
  }, []);

  // Close the menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock scroll + Escape to close while the menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const index = [...NAV_LINKS, { name: 'Contact', path: '/contact' }];

  return (
    <>
      <header
        className={`${open ? 'theme-red' : 'theme-light'} fixed inset-x-0 top-0 z-[60] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ background: 'transparent' }}
      >
        <div
          className={`absolute inset-0 -z-10 border-b border-fg/10 bg-bg/85 transition-opacity duration-500 ${
            scrolled && !open ? 'opacity-100 backdrop-blur-md' : 'opacity-0'
          }`}
        />
        <div
          className={`mx-auto grid grid-cols-2 items-center gap-4 px-5 transition-[padding] duration-500 md:px-10 lg:grid-cols-3 ${
            scrolled ? 'py-3' : 'py-5'
          }`}
        >
          <Link to="/" aria-label="Innoaivators home" className="flex items-center gap-3 justify-self-start">
            <span className={`transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}>
              <LogoMark className="h-10 w-auto md:h-11" />
            </span>
            <Wordmark className="text-xl md:text-2xl" />
          </Link>

          <div className="hidden items-center justify-center gap-6 lg:flex">
            <span className="label flex items-center gap-2 text-fg">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
              booking q1 — 2027
            </span>
            <span className="label">
              madurai, in · <LiveClock className="text-fg" />
            </span>
          </div>

          <div className="flex items-center justify-self-end gap-3">
            <button
              type="button"
              onClick={openInternshipPopup}
              data-cursor="apply"
              className={`hidden items-center gap-2 rounded-full border border-fg/25 px-4 py-2.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent xl:inline-flex ${
                open ? 'invisible' : ''
              }`}
            >
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
              <span className="font-mono uppercase tracking-[0.14em]">internships</span>
            </button>
            <Link to="/contact" className={`btn-pill hidden md:inline-flex ${open ? 'invisible' : ''}`}>
              <span>let&apos;s talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`flex h-12 items-center gap-3 rounded-full pl-5 pr-4 text-sm font-medium transition-colors ${
                open ? 'bg-white text-ink hover:bg-ink hover:text-white' : 'bg-ink text-white hover:bg-signal'
              }`}
            >
              <span className="relative block h-5 overflow-hidden">
                <span
                  className={`block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                    open ? '-translate-y-5' : 'translate-y-0'
                  }`}
                >
                  <span className="block h-5 leading-5">menu</span>
                  <span className="block h-5 leading-5">close</span>
                </span>
              </span>
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0.5 h-[1.5px] w-full bg-current transition-transform duration-500 ${
                    open ? 'translate-y-[4px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0.5 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${
                    open ? '-translate-y-[4px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="theme-red fixed inset-0 z-50 overflow-y-auto"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="mx-auto flex min-h-full flex-col justify-between gap-16 px-5 pb-8 pt-28 md:px-10 md:pt-32">
              <div className="grid gap-12 lg:grid-cols-12">
                <nav className="lg:col-span-7" aria-label="Primary">
                  <p className="label mb-6">index</p>
                  <ul className="group/list">
                    {index.map((link, i) => (
                      <MenuItem
                        key={link.path}
                        n={i + 1}
                        to={link.path}
                        active={location.pathname === link.path}
                        size="lg"
                        delay={0.25 + i * 0.06}
                      >
                        {link.name}
                      </MenuItem>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openInternshipPopup();
                    }}
                    className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <span className="h-2 w-2 animate-blink rounded-full bg-signal" />
                    <span>college internship cohort</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </nav>

                <nav className="lg:col-span-5" aria-label="Services">
                  <p className="label mb-6">services</p>
                  <ul className="group/list">
                    {SERVICE_LINKS.map((s, i) => (
                      <MenuItem
                        key={s.path}
                        n={index.length + i + 1}
                        to={s.path}
                        active={location.pathname === s.path}
                        size="sm"
                        delay={0.35 + i * 0.05}
                      >
                        {s.name}
                      </MenuItem>
                    ))}
                  </ul>
                </nav>
              </div>

              <motion.div
                className="grid gap-6 border-t border-fg/20 pt-6 text-sm md:grid-cols-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div>
                  <p className="label mb-2">write</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="link-draw">
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="label mb-2">call</p>
                  <a href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`} className="link-draw">
                    {CONTACT_INFO.phones[0]}
                  </a>
                </div>
                <div>
                  <p className="label mb-2">follow</p>
                  <div className="flex gap-4">
                    {SOCIAL_LINKS.map((s) => (
                      <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="link-draw">
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="md:text-right">
                  <p className="label mb-2">local time</p>
                  <LiveClock />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuItem({
  n,
  to,
  active,
  size,
  delay,
  children,
}: {
  n: number;
  to: string;
  active: boolean;
  size: 'lg' | 'sm';
  delay: number;
  children: ReactNode;
}) {
  return (
    <li className="overflow-hidden border-b border-fg/20">
      <motion.div initial={{ y: '100%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, ease: EASE, delay }}>
        <Link
          to={to}
          className="group/item flex items-baseline gap-4 py-3 transition-opacity duration-300 group-hover/list:opacity-40 hover:!opacity-100 md:gap-6"
        >
          <span className="label w-8 shrink-0 tabular-nums">{String(n).padStart(2, '0')}</span>
          <span
            className={`display transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover/item:translate-x-3 ${
              size === 'lg' ? 'text-6xl md:text-8xl' : 'text-3xl md:text-4xl'
            } ${active ? 'text-ink' : 'text-fg'}`}
          >
            {children}
          </span>
          {active && <span className="label ml-2 self-center rounded-full bg-ink px-2 py-0.5 text-white">you are here</span>}
          <ArrowUpRight
            className={`ml-auto shrink-0 -translate-x-4 opacity-0 transition-all duration-500 group-hover/item:translate-x-0 group-hover/item:opacity-100 ${
              size === 'lg' ? 'h-10 w-10' : 'h-6 w-6'
            }`}
          />
        </Link>
      </motion.div>
    </li>
  );
}
