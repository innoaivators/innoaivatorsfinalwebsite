import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark } from './Brand';

const WORDS = ['discover.', 'design.', 'build.', 'accelerate.'];
const SESSION_KEY = 'inno-preloaded';

/** Counter preloader (000 → 100) shown once per browser session. */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 1800;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        sessionStorage.setItem(SESSION_KEY, '1');
        window.setTimeout(() => setVisible(false), 250);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) document.body.style.overflow = '';
  }, [visible]);

  const word = WORDS[Math.min(WORDS.length - 1, Math.floor(count / (100 / WORDS.length)))];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="theme-light fixed inset-0 z-[200] flex flex-col justify-between p-6 md:p-10"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="flex items-start justify-between">
            <LogoMark className="h-14 w-auto md:h-16" />
            <span className="label">madurai — in</span>
          </div>

          <div className="flex flex-col items-start gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
            <span className="display text-5xl text-accent md:text-7xl">{word}</span>
            <span className="display self-end tabular-nums text-[34vw] leading-none md:self-auto md:text-[18vw]">
              {String(count).padStart(3, '0')}
            </span>
          </div>

          <div className="h-px w-full bg-fg/10">
            <div
              className="h-px w-full origin-left bg-accent will-change-transform"
              style={{ transform: `scaleX(${count / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
