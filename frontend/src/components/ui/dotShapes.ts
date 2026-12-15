/**
 * Service icons drawn once on a 400×400 offscreen canvas, then sampled into
 * exactly `count` dots so every shape can morph into every other one.
 * Ink parts become ink dots; parts drawn in red become red accent dots.
 */

export interface ShapePoints {
  /** x, y in [-0.5, 0.5] (relative to the shape box), interleaved */
  xy: Float32Array;
  red: Uint8Array;
  /** grid spacing used, as a fraction of the shape box */
  step: number;
}

const S = 400;
const INK = '#0D0D0D';
const RED = '#E02424';

type Draw = (ctx: CanvasRenderingContext2D) => void;

const stroke = (ctx: CanvasRenderingContext2D, color: string, width: number, build: () => void) => {
  ctx.beginPath();
  build();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
};

const fill = (ctx: CanvasRenderingContext2D, color: string, build: () => void) => {
  ctx.beginPath();
  build();
  ctx.fillStyle = color;
  ctx.fill();
};

/** Browser window with a </> glyph. */
const web: Draw = (ctx) => {
  stroke(ctx, INK, 14, () => ctx.roundRect(40, 70, 320, 260, 22));
  stroke(ctx, INK, 12, () => {
    ctx.moveTo(40, 125);
    ctx.lineTo(360, 125);
  });
  [78, 108, 138].forEach((x, i) => fill(ctx, i === 0 ? RED : INK, () => ctx.arc(x, 98, 9, 0, Math.PI * 2)));
  stroke(ctx, INK, 15, () => {
    ctx.moveTo(152, 180);
    ctx.lineTo(115, 228);
    ctx.lineTo(152, 276);
    ctx.moveTo(248, 180);
    ctx.lineTo(285, 228);
    ctx.lineTo(248, 276);
  });
  stroke(ctx, RED, 15, () => {
    ctx.moveTo(220, 170);
    ctx.lineTo(180, 286);
  });
};

/** Phone with an app grid. */
const app: Draw = (ctx) => {
  stroke(ctx, INK, 14, () => ctx.roundRect(118, 28, 164, 344, 32));
  fill(ctx, INK, () => ctx.roundRect(172, 48, 56, 12, 6));
  const xs = [148, 186, 224];
  const ys = [92, 134, 176, 218, 260];
  ys.forEach((y, r) =>
    xs.forEach((x, c) => fill(ctx, r === 1 && c === 1 ? RED : INK, () => ctx.roundRect(x, y, 28, 28, 7))),
  );
  fill(ctx, INK, () => ctx.roundRect(170, 336, 60, 9, 4.5));
};

/** Microcontroller chip broadcasting a signal. */
const iot: Draw = (ctx) => {
  stroke(ctx, INK, 14, () => ctx.roundRect(130, 196, 140, 140, 16));
  fill(ctx, RED, () => ctx.roundRect(172, 238, 56, 56, 8));
  stroke(ctx, INK, 10, () => {
    for (let i = 0; i < 4; i++) {
      const p = 152 + i * 32;
      ctx.moveTo(p, 196);
      ctx.lineTo(p, 170);
      ctx.moveTo(p, 336);
      ctx.lineTo(p, 362);
      const q = 218 + i * 32;
      ctx.moveTo(130, q);
      ctx.lineTo(104, q);
      ctx.moveTo(270, q);
      ctx.lineTo(296, q);
    }
  });
  [42, 78, 114].forEach((r, i) =>
    stroke(ctx, i === 0 ? RED : INK, 12, () => ctx.arc(200, 150, r, Math.PI * 1.22, Math.PI * 1.78)),
  );
};

/** Neural network: three layers of nodes and their links. */
const ai: Draw = (ctx) => {
  const layers = [
    [{ x: 80, y: 120 }, { x: 80, y: 200 }, { x: 80, y: 280 }],
    [{ x: 200, y: 80 }, { x: 200, y: 160 }, { x: 200, y: 240 }, { x: 200, y: 320 }],
    [{ x: 320, y: 150 }, { x: 320, y: 250 }],
  ];
  stroke(ctx, INK, 7, () => {
    for (let l = 0; l < layers.length - 1; l++)
      for (const a of layers[l])
        for (const b of layers[l + 1]) {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
  });
  layers.forEach((layer, l) =>
    layer.forEach((n) => fill(ctx, l === 2 ? RED : INK, () => ctx.arc(n.x, n.y, l === 1 ? 20 : 22, 0, Math.PI * 2))),
  );
};

/** Growth chart: rising bars with a red trend arrow. */
const marketing: Draw = (ctx) => {
  stroke(ctx, INK, 12, () => {
    ctx.moveTo(56, 56);
    ctx.lineTo(56, 344);
    ctx.lineTo(352, 344);
  });
  [70, 120, 175, 235].forEach((h, i) => fill(ctx, INK, () => ctx.roundRect(92 + i * 62, 326 - h, 38, h, [8, 8, 0, 0])));
  stroke(ctx, RED, 14, () => {
    ctx.moveTo(100, 236);
    ctx.lineTo(170, 186);
    ctx.lineTo(232, 204);
    ctx.lineTo(324, 98);
  });
  fill(ctx, RED, () => {
    ctx.moveTo(344, 74);
    ctx.lineTo(338, 122);
    ctx.lineTo(300, 92);
    ctx.closePath();
  });
};

export const SERVICE_SHAPES: Draw[] = [web, app, iot, ai, marketing];

/** Samples one drawing into exactly `count` points, ordered by angle so morphs swirl. */
function sampleShape(draw: Draw, count: number): ShapePoints {
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  draw(ctx);
  const { data } = ctx.getImageData(0, 0, S, S);

  let area = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 140) area++;
  // grid spacing that yields roughly `count` dots, for an even, tidy pattern
  const step = Math.max(1.5, Math.sqrt(area / count));

  const pts: { x: number; y: number; red: boolean }[] = [];
  for (let y = step / 2; y < S; y += step) {
    for (let x = step / 2; x < S; x += step) {
      const k = ((y | 0) * S + (x | 0)) * 4;
      if (data[k + 3] > 140) pts.push({ x, y, red: data[k] > 150 && data[k + 1] < 120 });
    }
  }

  // trim or pad to exactly `count`
  while (pts.length > count) pts.splice((Math.random() * pts.length) | 0, 1);
  while (pts.length < count && pts.length > 0) {
    const p = pts[(Math.random() * pts.length) | 0];
    pts.push({ x: p.x + (Math.random() - 0.5) * step * 0.5, y: p.y + (Math.random() - 0.5) * step * 0.5, red: p.red });
  }

  pts.sort((a, b) => Math.atan2(a.y - S / 2, a.x - S / 2) - Math.atan2(b.y - S / 2, b.x - S / 2));

  const xy = new Float32Array(count * 2);
  const red = new Uint8Array(count);
  pts.forEach((p, i) => {
    xy[i * 2] = p.x / S - 0.5;
    xy[i * 2 + 1] = p.y / S - 0.5;
    red[i] = p.red ? 1 : 0;
  });
  return { xy, red, step: step / S };
}

/** One service icon (index into SERVICE_SHAPES) as `count` dots. */
export function buildServiceShape(index: number, count: number): ShapePoints {
  return sampleShape(SERVICE_SHAPES[index], count);
}

export function buildServiceShapes(count: number): ShapePoints[] {
  return SERVICE_SHAPES.map((d) => sampleShape(d, count));
}
