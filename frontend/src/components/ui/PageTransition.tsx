import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { readDisplayFont, sampleWord, type FontInfo } from './dotText';
import { buildServiceShape } from './dotShapes';

const EASE = [0.7, 0, 0.2, 1] as const;
const TAU = Math.PI * 2;

// Timeline (seconds)
const ASSEMBLE = 0.8; // last dot lands
const REVEAL = 1.15; // overlay starts wiping away; dots burst toward the viewer

/** What the dots become on each page. Services use their icon; others spell a word. */
const PAGES: Record<string, { word?: string; shape?: number; title: string }> = {
  '/': { word: 'innoaivators', title: 'home' },
  '/about': { word: 'about', title: 'about us' },
  '/contact': { word: 'contact', title: "let's talk" },
  '/web-development': { shape: 0, title: 'web development' },
  '/app-development': { shape: 1, title: 'app development' },
  '/iot-development': { shape: 2, title: 'iot development' },
  '/ai-automations': { shape: 3, title: 'ai automations' },
  '/digital-marketing': { shape: 4, title: 'digital marketing' },
};

let cachedFont: FontInfo | null = null;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/**
 * Plays a short dot transition whenever the route changes (not on first load,
 * which has the splash): dots fly in and form the page's word or service icon,
 * then burst out as the overlay wipes away. Click or any key skips it.
 */
export function PageTransition() {
  const { pathname } = useLocation();
  const lastPath = useRef(pathname);
  const [run, setRun] = useState<{ id: number; path: string } | null>(null);

  // Layout effect: the overlay is up before the new page paints.
  // Only a real change of page triggers it (not first load, not effect re-runs).
  useLayoutEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setRun({ id: performance.now(), path: pathname });
  }, [pathname]);

  return (
    <AnimatePresence>
      {run && <Overlay key={run.id} path={run.path} onDone={() => setRun((r) => (r?.id === run.id ? null : r))} />}
    </AnimatePresence>
  );
}

function Overlay({ path, onDone }: { path: string; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const page = PAGES[path] ?? { word: 'innoaivators', title: path.replace(/^\//, '') };
  const isShape = page.shape !== undefined;
  const [captionTop, setCaptionTop] = useState<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const css = getComputedStyle(canvas);
    const fg = (css.getPropertyValue('--fg').trim() || '13 13 13').split(/\s+/).join(', ');
    const accent = (css.getPropertyValue('--accent').trim() || '224 36 36').split(/\s+/).join(', ');

    // --- target points, centred on (0, 0) ---------------------------------
    let tx: Float32Array;
    let ty: Float32Array;
    let red: Uint8Array;
    let radius: number;
    let halfH: number;
    const cy = isShape ? H * 0.44 : H * 0.48;

    if (isShape) {
      const D = Math.min(W * 0.7, H * 0.46);
      const s = buildServiceShape(page.shape!, W < 640 ? 800 : 1300);
      const n = s.red.length;
      tx = new Float32Array(n);
      ty = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        tx[i] = s.xy[i * 2] * D;
        ty[i] = s.xy[i * 2 + 1] * D;
      }
      red = s.red;
      radius = Math.max(1, s.step * D * 0.36);
      halfH = D / 2;
    } else {
      cachedFont ??= readDisplayFont();
      const word = sampleWord(page.word!, cachedFont, { maxWidth: W * 0.8, maxFs: Math.min(220, H * 0.26) });
      if (!word) {
        doneRef.current();
        return;
      }
      const n = word.samples.length;
      tx = new Float32Array(n);
      ty = new Float32Array(n);
      red = new Uint8Array(n);
      word.samples.forEach((p, i) => {
        tx[i] = p.x - word.cx;
        ty[i] = p.y - word.cy;
        red[i] = p.red ? 1 : 0;
      });
      radius = word.step * 0.4;
      halfH = word.height / 2;
    }
    setCaptionTop(cy + halfH + 28);

    // --- start positions in 3D: a wide cloud around and in front of the target
    const n = tx.length;
    const sx = new Float32Array(n);
    const sy = new Float32Array(n);
    const sz = new Float32Array(n);
    const delay = new Float32Array(n);
    const spin = new Float32Array(n);
    const R = Math.max(W, H);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU;
      const r = R * (0.4 + Math.random() * 0.6);
      sx[i] = Math.cos(a) * r;
      sy[i] = Math.sin(a) * r * 0.75;
      sz[i] = -1400 + Math.random() * 1700;
      delay[i] = ((tx[i] / W + 0.5) * 0.18 + Math.random() * 0.12);
      spin[i] = (1.2 + Math.random() * 1.6) * (Math.random() < 0.5 ? -1 : 1);
    }

    const focal = 900;
    const cx = W / 2;
    const BUCKETS = 4;
    const inkPaths = Array.from({ length: BUCKETS }, () => new Path2D());
    const redPaths = Array.from({ length: BUCKETS }, () => new Path2D());
    const inkColors = Array.from({ length: BUCKETS }, (_, b) => `rgba(${fg}, ${((b + 1) / BUCKETS) * 0.92})`);
    const redColors = Array.from({ length: BUCKETS }, (_, b) => `rgba(${accent}, ${(b + 1) / BUCKETS})`);

    let raf = 0;
    let finished = false;
    const t0 = performance.now();

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      for (let b = 0; b < BUCKETS; b++) {
        inkPaths[b] = new Path2D();
        redPaths[b] = new Path2D();
      }
      const out = Math.max(0, t - REVEAL); // burst phase
      const burst = out * out;

      for (let i = 0; i < n; i++) {
        const a = clamp01((t - delay[i]) / (ASSEMBLE - 0.3));
        const e = easeOutCubic(a);
        let x = sx[i] + (tx[i] - sx[i]) * e;
        let y = sy[i] + (ty[i] - sy[i]) * e;
        let z = sz[i] * (1 - e);
        const ang = (1 - e) * spin[i];
        if (ang) {
          const c = Math.cos(ang);
          const s = Math.sin(ang);
          const rx = x * c - y * s;
          y = x * s + y * c;
          x = rx;
        }
        // gentle ripple while holding
        z += Math.sin(t * 6 - tx[i] * 0.02) * 6 * e;
        if (burst) {
          x += tx[i] * burst * 2.2;
          y += ty[i] * burst * 2.2;
          z += burst * 2600;
        }
        const sc = focal / Math.max(80, focal - z);
        const px = cx + x * sc;
        const py = cy + y * sc;
        const r = radius * sc;
        const alpha = Math.min(clamp01(a * 4), 1 - clamp01(out / 0.5));
        if (alpha <= 0.02) continue;
        const b = Math.min(BUCKETS - 1, (alpha * BUCKETS) | 0);
        const path = red[i] ? redPaths[b] : inkPaths[b];
        path.moveTo(px + r, py);
        path.arc(px, py, r, 0, TAU);
      }
      for (let b = 0; b < BUCKETS; b++) {
        ctx.fillStyle = inkColors[b];
        ctx.fill(inkPaths[b]);
        ctx.fillStyle = redColors[b];
        ctx.fill(redPaths[b]);
      }

      if (!finished && t >= REVEAL) {
        finished = true;
        doneRef.current();
      }
      if (t < REVEAL + 0.7) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const skip = () => {
      if (!finished) {
        finished = true;
        doneRef.current();
      }
    };
    window.addEventListener('keydown', skip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', skip);
    };
  }, [isShape, page.shape, page.word]);

  return (
    <motion.div
      role="presentation"
      onClick={() => doneRef.current()}
      className="theme-light fixed inset-0 z-[190] cursor-pointer overflow-hidden"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.65, ease: EASE }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

      {captionTop !== null && (
        <motion.p
          className={`absolute inset-x-0 text-center ${isShape ? 'display text-4xl md:text-6xl' : 'label'}`}
          style={{ top: captionTop }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.4, ease: EASE }}
        >
          {page.title}
        </motion.p>
      )}

      <span className="label absolute bottom-6 left-6 md:bottom-10 md:left-10">
        <span className="text-accent">(→)</span> {path === '/' ? '/home' : path}
      </span>
    </motion.div>
  );
}
