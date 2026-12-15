import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark } from './Brand';
import type { DotSplash } from './DotSplashScene';
import { readDisplayFont, whenFontReady } from './dotText';

const WORDS = ['discover.', 'design.', 'build.', 'accelerate.'];
const SESSION_KEY = 'inno-preloaded';
const NAME = 'innoaivators';
const EASE = [0.7, 0, 0.2, 1] as const;

const DOTS_DURATION = 3700; // ms: matches SPLASH_TIMING.scatterEnd in DotSplashScene
const COUNTER_DURATION = 1800; // ms: plain counter fallback
const LOAD_TIMEOUT = 1500; // ms to wait for the 3D scene before falling back

type Mode = 'loading' | 'dots' | 'counter';

/**
 * Loads the three.js dot scene on demand and runs it on a full-screen canvas.
 * Reports whether it could start; disposes itself when unmounted.
 */
function DotStage({ onReady }: { onReady: (ok: boolean) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;
    let splash: DotSplash | null = null;
    const font = readDisplayFont();
    const fontsReady = whenFontReady(font);

    Promise.all([import('./DotSplashScene'), fontsReady])
      .then(([mod]) => {
        if (cancelled || !canvasRef.current) return;
        splash = mod.createDotSplash(canvasRef.current, NAME, font);
        if (!splash) return readyRef.current(false);
        splash.start();
        readyRef.current(true);
      })
      .catch(() => {
        if (!cancelled) readyRef.current(false);
      });

    return () => {
      cancelled = true;
      splash?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/**
 * Splash shown once per browser session: a 3D cloud of dots assembles into
 * "innoaivators", then scatters into the hero's dot grid. Falls back to the
 * plain counter if WebGL or the scene can't load in time.
 */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });
  const [mode, setMode] = useState<Mode>('loading');
  const [progress, setProgress] = useState(0);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    sessionStorage.setItem(SESSION_KEY, '1');
    setProgress(1);
    setVisible(false);
  }, []);

  const onReady = useCallback((ok: boolean) => {
    setMode((m) => (m === 'loading' ? (ok ? 'dots' : 'counter') : m));
  }, []);

  // Lock scrolling, allow skipping, and fall back if the scene is slow.
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const fallback = window.setTimeout(() => setMode((m) => (m === 'loading' ? 'counter' : m)), LOAD_TIMEOUT);
    window.addEventListener('keydown', finish);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener('keydown', finish);
      document.body.style.overflow = '';
    };
  }, [visible, finish]);

  // Drive the progress bar / counter once the chosen splash is running.
  useEffect(() => {
    if (!visible || mode === 'loading') return;
    const duration = mode === 'dots' ? DOTS_DURATION : COUNTER_DURATION;
    const start = performance.now();
    let raf = 0;
    let timer = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(step);
      else timer = window.setTimeout(finish, mode === 'dots' ? 50 : 250);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [visible, mode, finish]);

  const count = Math.round(progress * 100);
  const word = WORDS[Math.min(WORDS.length - 1, Math.floor(count / (100 / WORDS.length)))];
  const dots = mode !== 'counter';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="presentation"
          onClick={finish}
          className="theme-light fixed inset-0 z-[200] flex cursor-pointer flex-col justify-between overflow-hidden p-6 md:p-10"
          initial={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
          // Dots end as the hero's own grid, so a soft fade reads as one motion; the counter wipes up.
          exit={dots ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: dots ? 0.6 : 0.9, ease: EASE }}
        >
          {dots && <DotStage onReady={onReady} />}

          <div className="relative flex items-start justify-between">
            <LogoMark className="h-12 w-auto md:h-14" />
            <span className="label">madurai — in</span>
          </div>

          {mode === 'counter' && (
            <span className="display relative self-end tabular-nums text-[34vw] leading-none md:text-[18vw]">
              {String(count).padStart(3, '0')}
            </span>
          )}

          <div className="relative">
            <div className="mb-3 flex items-end justify-between">
              <span className="display text-2xl text-accent md:text-4xl">{mode === 'loading' ? '' : word}</span>
              <span className="flex items-center gap-4">
                <span className="label hidden md:inline">click or press any key to skip</span>
                {dots && <span className="font-mono text-sm tabular-nums text-muted">{String(count).padStart(3, '0')}</span>}
              </span>
            </div>
            <div className="h-px w-full bg-fg/10">
              <div
                className="h-px w-full origin-left bg-accent will-change-transform"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
