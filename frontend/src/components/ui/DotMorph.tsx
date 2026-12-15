import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';
import { buildServiceShapes, type ShapePoints } from './dotShapes';

const TAU = Math.PI * 2;
const GLOW_BUCKETS = 5;
const SPRING = 0.075;
const DAMPING = 0.8;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * Dots that morph between the service icons as `position` moves from 0 to
 * (shapes - 1). Mid-morph the dots burst out in depth and swirl, so it reads
 * as 3D. The cloud tilts toward the pointer, dots dodge it and glow red while
 * displaced (same feel as the footer wordmark).
 */
export function DotMorph({ position, className = '' }: { position: MotionValue<number>; className?: string }) {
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
    const fg = (css.getPropertyValue('--fg').trim() || '13 13 13').split(/\s+/).join(', ');
    const accent = (css.getPropertyValue('--accent').trim() || '224 36 36').split(/\s+/).join(', ');
    const inkColor = `rgba(${fg}, 0.9)`;
    const redColor = `rgba(${accent}, 1)`;
    const glowColors = Array.from(
      { length: GLOW_BUCKETS },
      (_, b) => `rgba(${accent}, ${(0.45 + ((b + 1) / GLOW_BUCKETS) * 0.55).toFixed(3)})`,
    );

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let shapes: ShapePoints[] = [];
    let n = 0;
    let stepAvg = 0.01;
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let pr = new Float32Array(0); // radius per dot (depth)
    let isRed = new Uint8Array(0);
    let delay = new Float32Array(0);
    let depth = new Float32Array(0);
    let swirl = new Float32Array(0);
    let inkIdx = new Int32Array(0);
    let redIdx = new Int32Array(0);
    let glowIdx: Int32Array[] = [];
    const glowCounts = new Int32Array(GLOW_BUCKETS);

    const pointer = { x: -9999, y: -9999, inside: false, nx: 0, ny: 0 };
    const tilt = { x: 0, y: 0 };
    let ready = false;
    let visible = false;
    let running = false;
    let raf = 0;
    let t = 0;
    let last = 0;

    const resize = () => {
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      resize();
      n = width < 640 ? 900 : 1500;
      shapes = buildServiceShapes(n);
      stepAvg = shapes.reduce((a, s) => a + s.step, 0) / shapes.length;
      px = new Float32Array(n);
      py = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      pr = new Float32Array(n);
      isRed = new Uint8Array(n);
      delay = new Float32Array(n);
      depth = new Float32Array(n);
      swirl = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        // start as a loose cloud: the first shape assembles as the section arrives
        px[i] = Math.random() * width;
        py[i] = Math.random() * height;
        delay[i] = Math.random() * 0.35;
        depth[i] = Math.random() * 2 - 1;
        swirl[i] = (Math.random() * 2 - 1) * 1.1;
      }
      inkIdx = new Int32Array(n);
      redIdx = new Int32Array(n);
      glowIdx = Array.from({ length: GLOW_BUCKETS }, () => new Int32Array(n));
      ready = true;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!reduced) t += dt;

      const count = shapes.length;
      const u = Math.min(count - 1, Math.max(0, position.get()));
      const i0 = Math.min(count - 2, Math.floor(u));
      const m = smooth(0.2, 0.8, u - i0); // hold each shape, morph in between
      const A = shapes[i0];
      const B = shapes[i0 + 1];

      // tilt: slow idle sway + pointer parallax
      const ease = 1 - Math.exp(-6 * dt);
      const targetY = reduced ? 0 : Math.sin(t * 0.6) * 0.22 + (pointer.inside ? pointer.nx * 0.35 : 0);
      const targetX = reduced ? 0 : (pointer.inside ? -pointer.ny * 0.25 : 0) + Math.sin(t * 0.45) * 0.06;
      tilt.y += (targetY - tilt.y) * ease;
      tilt.x += (targetX - tilt.x) * ease;
      const cy = Math.cos(tilt.y);
      const sy = Math.sin(tilt.y);
      const cx = Math.cos(tilt.x);
      const sx = Math.sin(tilt.x);

      const D = Math.min(width, height) * 0.86;
      const focal = D * 2.2;
      const ox = width / 2;
      const oy = height / 2;
      const baseR = Math.max(1, stepAvg * D * 0.36);
      const reach = Math.max(50, D * 0.16);
      const reachSq = reach * reach;
      const push = reach * 0.1;
      const glowSpan = baseR * 9;

      let ni = 0;
      let nr = 0;
      glowCounts.fill(0);

      for (let i = 0; i < n; i++) {
        const k = easeInOut(clamp01((m - delay[i]) / 0.65));
        const bump = Math.sin(Math.PI * k);
        let x = A.xy[i * 2] + (B.xy[i * 2] - A.xy[i * 2]) * k;
        let y = A.xy[i * 2 + 1] + (B.xy[i * 2 + 1] - A.xy[i * 2 + 1]) * k;
        // swirl around the centre while travelling
        const ang = bump * swirl[i];
        if (ang !== 0) {
          const c = Math.cos(ang);
          const s = Math.sin(ang);
          const rx = x * c - y * s;
          y = x * s + y * c;
          x = rx;
        }
        const z = (depth[i] * 0.04 + depth[i] * bump * 0.55) * D;
        const X = x * D;
        const Y = y * D;

        // rotate (Y axis, then X axis) and project
        const X1 = X * cy + z * sy;
        const Z1 = -X * sy + z * cy;
        const Y1 = Y * cx - Z1 * sx;
        const Z2 = Y * sx + Z1 * cx;
        const sc = focal / Math.max(focal * 0.2, focal - Z2);
        const tx = ox + X1 * sc;
        const ty = oy + Y1 * sc;
        pr[i] = baseR * sc;
        isRed[i] = k < 0.5 ? A.red[i] : B.red[i];

        if (reduced) {
          px[i] = tx;
          py[i] = ty;
        } else {
          let fx = (tx - px[i]) * SPRING;
          let fy = (ty - py[i]) * SPRING;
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
        }

        if (isRed[i]) {
          redIdx[nr++] = i;
          continue;
        }
        const ddx = px[i] - tx;
        const ddy = py[i] - ty;
        const g = Math.min(1, Math.sqrt(ddx * ddx + ddy * ddy) / glowSpan);
        if (g < 0.12) inkIdx[ni++] = i;
        else {
          const b = Math.min(GLOW_BUCKETS - 1, (g * GLOW_BUCKETS) | 0);
          glowIdx[b][glowCounts[b]++] = i;
        }
      }

      ctx.clearRect(0, 0, width, height);
      const paint = (idx: Int32Array, len: number, color: string) => {
        if (!len) return;
        ctx.beginPath();
        for (let j = 0; j < len; j++) {
          const i = idx[j];
          ctx.moveTo(px[i] + pr[i], py[i]);
          ctx.arc(px[i], py[i], pr[i], 0, TAU);
        }
        ctx.fillStyle = color;
        ctx.fill();
      };
      paint(inkIdx, ni, inkColor);
      for (let b = 0; b < GLOW_BUCKETS; b++) paint(glowIdx[b], glowCounts[b], glowColors[b]);
      paint(redIdx, nr, redColor);

      if (visible && running) raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const should = ready && visible;
      if (should && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !ready) init();
        sync();
      },
      { rootMargin: '150px 0px' },
    );
    io.observe(wrap);

    const ro = new ResizeObserver(() => ready && resize());
    ro.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = pointer.x > 0 && pointer.y > 0 && pointer.x < rect.width && pointer.y < rect.height;
      pointer.nx = (pointer.x / rect.width) * 2 - 1;
      pointer.ny = (pointer.y / rect.height) * 2 - 1;
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onDown = (e: PointerEvent) => {
      if (!ready || reduced) return;
      const rect = canvas.getBoundingClientRect();
      const x0 = e.clientX - rect.left;
      const y0 = e.clientY - rect.top;
      const blast = Math.min(width, height) * 0.4;
      for (let i = 0; i < n; i++) {
        const dx = px[i] - x0;
        const dy = py[i] - y0;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < blast && d > 0.0001) {
          const f = (1 - d / blast) * blast * 0.12;
          vx[i] += (dx / d) * f;
          vy[i] += (dy / d) * f;
        }
      }
    };

    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave, { passive: true });
      canvas.addEventListener('pointerdown', onDown);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [position]);

  return (
    <div ref={wrapRef} className={`relative h-full w-full ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-pan-y" />
    </div>
  );
}
