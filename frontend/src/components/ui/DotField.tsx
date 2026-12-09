import { useEffect, useRef } from 'react';

const TAU = Math.PI * 2;
const BG_BUCKETS = 4;
const ACCENT_BUCKETS = 12;

/**
 * A grid of dots that swell and glow accent-red around the pointer.
 * Pauses when off-screen or hidden; renders a static grid under reduced motion.
 * Batches draw calls by opacity bucket to keep frame times sub-millisecond.
 */
export function DotField({ className = '', spacing = 28 }: { className?: string; spacing?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(canvas);
    const fg = (css.getPropertyValue('--fg').trim() || '13 13 13').split(/\s+/).join(', ');
    const accent = (css.getPropertyValue('--accent').trim() || '224 36 36').split(/\s+/).join(', ');

    // Pre-compute colour strings once so draw() never allocates or parses CSS strings per dot.
    const bgColors = Array.from({ length: BG_BUCKETS }, (_, b) => {
      const waveMid = -0.5 + (b + 0.5) / BG_BUCKETS;
      return `rgba(${fg}, ${(0.14 + waveMid * 0.1).toFixed(3)})`;
    });
    const bgRadii = Array.from({ length: BG_BUCKETS }, (_, b) => {
      const waveMid = -0.5 + (b + 0.5) / BG_BUCKETS;
      return Math.max(0.4, 0.9 + waveMid * 0.4);
    });
    const accentColors = Array.from({ length: ACCENT_BUCKETS }, (_, b) => {
      const kMid = (b + 0.5) / ACCENT_BUCKETS;
      return `rgba(${accent}, ${(0.3 + kMid * 0.7).toFixed(3)})`;
    });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const radius = 180;
    const radiusSq = radius * radius;

    let width = 0;
    let height = 0;
    let rectLeft = 0;
    let rectTop = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    let docHidden = document.hidden;
    let lastTime = 0;
    let t = 0;

    let cols = new Float32Array(0);
    let rows = new Float32Array(0);
    let sinX = new Float32Array(0);
    let cosY = new Float32Array(0);
    let bgBucketX: Float32Array[] = [];
    let bgBucketY: Float32Array[] = [];
    const bgCounts = new Int32Array(BG_BUCKETS);

    // At most ~pi * 180^2 / 28^2 ≈ 130 dots can fall inside radius, allocate safely for any spacing.
    let activeBucketX: Float32Array[] = [];
    let activeBucketY: Float32Array[] = [];
    let activeBucketR: Float32Array[] = [];
    const activeCounts = new Int32Array(ACCENT_BUCKETS);

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, clientX: -9999, clientY: -9999, hasMoved: false };

    const updateRect = () => {
      const rect = canvas.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
      if (pointer.hasMoved) {
        pointer.tx = pointer.clientX - rectLeft;
        pointer.ty = pointer.clientY - rectTop;
      }
      return rect;
    };

    const resize = () => {
      const rect = updateRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const start = spacing / 2;
      const colCount = width > start ? Math.ceil((width - start) / spacing) : 0;
      const rowCount = height > start ? Math.ceil((height - start) / spacing) : 0;
      cols = new Float32Array(colCount);
      rows = new Float32Array(rowCount);
      sinX = new Float32Array(colCount);
      cosY = new Float32Array(rowCount);

      for (let c = 0; c < colCount; c++) cols[c] = start + c * spacing;
      for (let r = 0; r < rowCount; r++) rows[r] = start + r * spacing;

      const total = Math.max(1, colCount * rowCount);
      bgBucketX = Array.from({ length: BG_BUCKETS }, () => new Float32Array(total));
      bgBucketY = Array.from({ length: BG_BUCKETS }, () => new Float32Array(total));

      const maxActive = Math.min(total, Math.ceil((Math.PI * radiusSq) / Math.max(1, spacing * spacing)) + 64);
      activeBucketX = Array.from({ length: ACCENT_BUCKETS }, () => new Float32Array(maxActive));
      activeBucketY = Array.from({ length: ACCENT_BUCKETS }, () => new Float32Array(maxActive));
      activeBucketR = Array.from({ length: ACCENT_BUCKETS }, () => new Float32Array(maxActive));
    };

    const drawFrame = (now: number) => {
      raf = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (!reduced) {
        const ease = 1 - Math.exp(-14 * dt);
        pointer.x += (pointer.tx - pointer.x) * ease;
        pointer.y += (pointer.ty - pointer.y) * ease;
        t += 0.72 * dt;
      }

      ctx.clearRect(0, 0, width, height);

      const colCount = cols.length;
      const rowCount = rows.length;
      if (colCount === 0 || rowCount === 0) return;

      if (reduced) {
        sinX.fill(0);
        cosY.fill(0);
      } else {
        for (let c = 0; c < colCount; c++) sinX[c] = Math.sin(cols[c] * 0.012 + t) * 0.25;
        for (let r = 0; r < rowCount; r++) cosY[r] = Math.cos(rows[r] * 0.014 + t * 0.8) * 0.25;
      }

      bgCounts.fill(0);
      activeCounts.fill(0);

      const pxCur = pointer.x;
      const pyCur = pointer.y;

      for (let c = 0; c < colCount; c++) {
        const x = cols[c];
        const dx = x - pxCur;
        const nearX = dx > -radius && dx < radius;
        const sx = sinX[c];

        for (let r = 0; r < rowCount; r++) {
          const y = rows[r];
          const wave = sx + cosY[r];

          if (nearX) {
            const dy = y - pyCur;
            if (dy > -radius && dy < radius) {
              const d2 = dx * dx + dy * dy;
              if (d2 < radiusSq) {
                const d = Math.sqrt(d2);
                const k = 1 - d / radius;
                if (k > 0.02) {
                  const invD = d > 0 ? (k * 14) / d : 0;
                  const px = x + dx * invD;
                  const py = y + dy * invD;
                  const dotR = Math.max(0.4, 0.9 + k * 2.4 + wave * 0.4);
                  const ab = Math.min(ACCENT_BUCKETS - 1, Math.max(0, (k * ACCENT_BUCKETS) | 0));
                  const idx = activeCounts[ab]++;
                  if (idx < activeBucketX[ab].length) {
                    activeBucketX[ab][idx] = px;
                    activeBucketY[ab][idx] = py;
                    activeBucketR[ab][idx] = dotR;
                  }
                  continue;
                }
              }
            }
          }

          const b = reduced ? 2 : Math.min(BG_BUCKETS - 1, Math.max(0, ((wave + 0.5) * BG_BUCKETS) | 0));
          const idx = bgCounts[b]++;
          bgBucketX[b][idx] = x;
          bgBucketY[b][idx] = y;
        }
      }

      // Draw all background dots in at most BG_BUCKETS (4) fill calls.
      for (let b = 0; b < BG_BUCKETS; b++) {
        const count = bgCounts[b];
        if (count === 0) continue;
        const bx = bgBucketX[b];
        const by = bgBucketY[b];
        const dotR = bgRadii[b];
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const x = bx[i];
          const y = by[i];
          ctx.moveTo(x + dotR, y);
          ctx.arc(x, y, dotR, 0, TAU);
        }
        ctx.fillStyle = bgColors[b];
        ctx.fill();
      }

      // Draw active accent dots batched by intensity bucket.
      for (let ab = 0; ab < ACCENT_BUCKETS; ab++) {
        const count = activeCounts[ab];
        if (count === 0) continue;
        const ax = activeBucketX[ab];
        const ay = activeBucketY[ab];
        const ar = activeBucketR[ab];
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const x = ax[i];
          const y = ay[i];
          const dotR = ar[i];
          ctx.moveTo(x + dotR, y);
          ctx.arc(x, y, dotR, 0, TAU);
        }
        ctx.fillStyle = accentColors[ab];
        ctx.fill();
      }

      if (!reduced && running) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    const syncLoop = () => {
      const shouldRun = !reduced && visible && !docHidden;
      if (shouldRun && !running) {
        running = true;
        lastTime = 0;
        raf = requestAnimationFrame(drawFrame);
      } else if (!shouldRun && running) {
        running = false;
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      pointer.clientX = e.clientX;
      pointer.clientY = e.clientY;
      pointer.tx = e.clientX - rectLeft;
      pointer.ty = e.clientY - rectTop;
      if (!pointer.hasMoved) {
        pointer.hasMoved = true;
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
    };

    const onLeave = () => {
      pointer.hasMoved = false;
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    const onScroll = () => {
      updateRect();
    };

    const onVisibility = () => {
      docHidden = document.hidden;
      syncLoop();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncLoop();
    });

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    resize();
    drawFrame(performance.now());
    io.observe(canvas);
    syncLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [spacing]);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden />;
}
