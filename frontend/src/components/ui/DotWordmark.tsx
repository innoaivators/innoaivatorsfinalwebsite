import { useEffect, useRef } from 'react';
import { readDisplayFont, sampleWord, whenFontReady } from './dotText';

const TAU = Math.PI * 2;
const GLOW_BUCKETS = 6;
const SPRING = 0.055;
const DAMPING = 0.84;

/**
 * The name built from dots (same look as the splash). Moving the pointer over
 * it pushes the dots away; they glow red while displaced and spring back home.
 * A click / tap sends a burst through the letters.
 * 2D canvas only: idles when at rest or off-screen; static under reduced motion.
 */
export function DotWordmark({ text = 'innoaivators', className = '' }: { text?: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(wrap);
    const fg = (css.getPropertyValue('--fg').trim() || '245 243 238').split(/\s+/).join(', ');
    const accent = (css.getPropertyValue('--accent').trim() || '224 36 36').split(/\s+/).join(', ');
    const baseColor = `rgba(${fg}, 0.3)`;
    const redColor = `rgba(${accent}, 0.95)`;
    const glowColors = Array.from(
      { length: GLOW_BUCKETS },
      (_, b) => `rgba(${accent}, ${(0.4 + ((b + 1) / GLOW_BUCKETS) * 0.6).toFixed(3)})`,
    );

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let radius = 2;
    let reach = 80; // pointer influence radius, px
    let n = 0;
    let hx = new Float32Array(0);
    let hy = new Float32Array(0);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let red = new Uint8Array(0);
    let baseIdx = new Int32Array(0);
    let redIdx = new Int32Array(0);
    let glowIdx: Int32Array[] = [];
    let glowR: Float32Array[] = [];
    const glowCounts = new Int32Array(GLOW_BUCKETS);

    const pointer = { x: -9999, y: -9999, inside: false };
    let font: ReturnType<typeof readDisplayFont> | null = null;
    let ready = false;
    let visible = false;
    let running = false;
    let raf = 0;
    let lastW = 0;
    let disposed = false;

    const build = () => {
      if (!font) return;
      const w = wrap.clientWidth;
      if (w < 10) return;
      lastW = w;
      const word = sampleWord(text, font, { maxWidth: w * 0.98, maxFs: 2000, stepDiv: 34, minStep: 4 });
      if (!word) return;

      const pad = word.fs * 0.16;
      width = w;
      height = Math.ceil(word.height + pad * 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = word.step * 0.36;
      reach = Math.max(60, Math.min(190, word.fs * 0.42));
      n = word.samples.length;
      hx = new Float32Array(n);
      hy = new Float32Array(n);
      red = new Uint8Array(n);
      word.samples.forEach((s, i) => {
        hx[i] = s.x - word.cx + width / 2;
        hy[i] = s.y - word.cy + height / 2;
        red[i] = s.red ? 1 : 0;
      });
      px = hx.slice();
      py = hy.slice();
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      baseIdx = new Int32Array(n);
      redIdx = new Int32Array(n);
      glowIdx = Array.from({ length: GLOW_BUCKETS }, () => new Int32Array(n));
      glowR = Array.from({ length: GLOW_BUCKETS }, () => new Float32Array(n));
      ready = true;
      draw();
      wake();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      let nb = 0;
      let nr = 0;
      glowCounts.fill(0);
      const glowSpan = radius * 7;

      for (let i = 0; i < n; i++) {
        if (red[i]) {
          redIdx[nr++] = i;
          continue;
        }
        const dx = px[i] - hx[i];
        const dy = py[i] - hy[i];
        const k = Math.min(1, Math.sqrt(dx * dx + dy * dy) / glowSpan);
        if (k < 0.08) {
          baseIdx[nb++] = i;
        } else {
          const b = Math.min(GLOW_BUCKETS - 1, (k * GLOW_BUCKETS) | 0);
          const c = glowCounts[b]++;
          glowIdx[b][c] = i;
          glowR[b][c] = radius * (1 + k * 0.4);
        }
      }

      const fill = (idx: Int32Array, count: number, color: string, r: number | Float32Array) => {
        if (!count) return;
        ctx.beginPath();
        for (let j = 0; j < count; j++) {
          const i = idx[j];
          const rr = typeof r === 'number' ? r : r[j];
          ctx.moveTo(px[i] + rr, py[i]);
          ctx.arc(px[i], py[i], rr, 0, TAU);
        }
        ctx.fillStyle = color;
        ctx.fill();
      };

      fill(baseIdx, nb, baseColor, radius);
      for (let b = 0; b < GLOW_BUCKETS; b++) fill(glowIdx[b], glowCounts[b], glowColors[b], glowR[b]);
      fill(redIdx, nr, redColor, radius * 1.05);
    };

    const tick = () => {
      raf = 0;
      if (disposed) return;
      let energy = 0;
      const reachSq = reach * reach;
      const push = reach * 0.09;

      for (let i = 0; i < n; i++) {
        let fx = (hx[i] - px[i]) * SPRING;
        let fy = (hy[i] - py[i]) * SPRING;
        if (pointer.inside) {
          const dx = px[i] - pointer.x;
          const dy = py[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < reachSq && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const f = (1 - d / reach) ** 2 * push;
            fx += (dx / d) * f;
            fy += (dy / d) * f;
          }
        }
        vx[i] = (vx[i] + fx) * DAMPING;
        vy[i] = (vy[i] + fy) * DAMPING;
        px[i] += vx[i];
        py[i] += vy[i];
        energy += Math.abs(vx[i]) + Math.abs(vy[i]) + Math.abs(hx[i] - px[i]) + Math.abs(hy[i] - py[i]);
      }
      draw();

      if (!pointer.inside && energy / Math.max(1, n) < 0.02) {
        // settle exactly home and sleep until the pointer comes back
        px.set(hx);
        py.set(hy);
        vx.fill(0);
        vy.fill(0);
        draw();
        running = false;
        return;
      }
      if (visible) raf = requestAnimationFrame(tick);
      else running = false;
    };

    function wake() {
      if (reduced || !ready || !visible || running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    }

    const toLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
    };

    const onMove = (e: PointerEvent) => {
      if (!ready) return;
      const { x, y, rect } = toLocal(e);
      pointer.x = x;
      pointer.y = y;
      pointer.inside = x > -reach && y > -reach && x < rect.width + reach && y < rect.height + reach;
      if (pointer.inside) wake();
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const onDown = (e: PointerEvent) => {
      if (!ready) return;
      const { x, y } = toLocal(e);
      const blast = reach * 2.2;
      for (let i = 0; i < n; i++) {
        const dx = px[i] - x;
        const dy = py[i] - y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < blast && d > 0.0001) {
          const f = (1 - d / blast) * reach * 0.32;
          vx[i] += (dx / d) * f;
          vy[i] += (dy / d) * f;
        }
      }
      wake();
    };

    // Sample lazily, the first time the footer gets near the viewport.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !font) {
          font = readDisplayFont(text);
          whenFontReady(font).then(() => !disposed && build());
        }
        if (visible) wake();
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(wrap);

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      if (!font || Math.abs(wrap.clientWidth - lastW) < 2) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    });
    ro.observe(wrap);

    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave, { passive: true });
      canvas.addEventListener('pointerdown', onDown);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className={`relative w-full ${className}`} aria-hidden>
      {/* reserve roughly the final height before the font is sampled, to avoid a jump */}
      <canvas ref={canvasRef} className="block w-full" style={{ height: '15vw' }} />
    </div>
  );
}
