/**
 * Shared helpers for the dot-built wordmark (splash + footer).
 * No three.js here, so importing this stays light.
 */

export interface FontInfo {
  family: string;
  weight: string;
  /** letter-spacing in px at a 100px font size */
  letterSpacing100: number;
}

export interface WordSample {
  x: number;
  y: number;
  red: boolean;
  edge: boolean;
}

export interface SampledWord {
  samples: WordSample[];
  /** centre of the sampled points, in sample space */
  cx: number;
  cy: number;
  /** bounds of the sampled points */
  width: number;
  height: number;
  fs: number;
  step: number;
}

/** Reads the display font the site uses, so dots spell the name in the same type. */
export function readDisplayFont(sampleText = 'innoaivators'): FontInfo {
  const probe = document.createElement('span');
  probe.className = 'display';
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;font-size:100px';
  probe.textContent = sampleText;
  document.body.appendChild(probe);
  const css = getComputedStyle(probe);
  const info: FontInfo = {
    family: css.fontFamily || 'sans-serif',
    weight: css.fontWeight || '600',
    letterSpacing100: parseFloat(css.letterSpacing) || 0,
  };
  probe.remove();
  return info;
}

/** Resolves once the display font is usable (or after a short timeout). */
export function whenFontReady(font: FontInfo, timeout = 900) {
  return Promise.race([
    document.fonts?.load(`${font.weight} 100px ${font.family}`).catch(() => undefined),
    new Promise((r) => setTimeout(r, timeout)),
  ]);
}

/**
 * Draws the word (every "i" gets the brand's red dot) and samples it on a grid.
 * The font size is fitted to `maxWidth`, capped by `maxFs`.
 */
export function sampleWord(
  text: string,
  font: FontInfo,
  { maxWidth, maxFs, stepDiv = 36, minStep = 3 }: { maxWidth: number; maxFs: number; stepDiv?: number; minStep?: number },
): SampledWord | null {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  const chars = text.split('').map((c) => (c === 'i' ? 'ı' : c));
  const measure = (size: number) => {
    ctx.font = `${font.weight} ${size}px ${font.family}`;
    const ls = (font.letterSpacing100 * size) / 100;
    const widths = chars.map((c) => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + ls * (chars.length - 1);
    return { widths, total, ls };
  };

  const base = measure(100).total;
  const fs = Math.max(24, Math.min(maxFs, (maxWidth * 100) / base));
  const { widths, total, ls } = measure(fs);

  const pad = fs * 0.15;
  canvas.width = Math.ceil(total + pad * 2);
  canvas.height = Math.ceil(fs * 1.35);
  ctx.font = `${font.weight} ${fs}px ${font.family}`;
  ctx.textBaseline = 'alphabetic';
  const baseline = fs * 1.05;
  const xHeight = ctx.measureText('x').actualBoundingBoxAscent || fs * 0.53;
  const dotR = fs * 0.095;

  let x = pad;
  chars.forEach((c, i) => {
    ctx.fillStyle = '#0D0D0D';
    ctx.fillText(c, x, baseline);
    if (text[i] === 'i') {
      ctx.fillStyle = '#E02424';
      ctx.beginPath();
      ctx.arc(x + widths[i] / 2, baseline - xHeight - fs * 0.075 - dotR, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
    x += widths[i] + ls;
  });

  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const step = Math.max(minStep, Math.round(fs / stepDiv));
  const solid = (px: number, py: number) =>
    px >= 0 && py >= 0 && px < width && py < height && data[(py * width + px) * 4 + 3] > 140;

  const samples: WordSample[] = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let py = 0; py < height; py += step) {
    for (let px = 0; px < width; px += step) {
      if (!solid(px, py)) continue;
      const k = (py * width + px) * 4;
      const red = data[k] > 150 && data[k + 1] < 120;
      const edge = !solid(px + step, py) || !solid(px - step, py) || !solid(px, py + step) || !solid(px, py - step);
      samples.push({ x: px, y: py, red, edge });
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
  }
  if (samples.length === 0) return null;
  return {
    samples,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    width: maxX - minX,
    height: maxY - minY,
    fs,
    step,
  };
}
