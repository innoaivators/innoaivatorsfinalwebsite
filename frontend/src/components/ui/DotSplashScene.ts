import {
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';
import { sampleWord, type FontInfo } from './dotText';

export type { FontInfo };

/**
 * Splash scene (loaded on demand): a 3D cloud of dots swirls in and assembles
 * into the word, holds with a gentle wave, then scatters flat into the same dot
 * grid the hero's DotField draws (28px spacing), so the page takes over seamlessly.
 *
 * World units are CSS pixels at z = 0, so the final grid lines up with the screen.
 */

export const SPLASH_TIMING = {
  assembleEnd: 2.0, // s: last particle lands
  scatterStart: 2.7, // s: word breaks apart into the grid
  scatterEnd: 3.65, // s: grid fully formed
};

export interface DotSplash {
  start(): void;
  dispose(): void;
}

const GRID_SPACING = 28; // matches DotField
const GRID_START = GRID_SPACING / 2;

// Raw sRGB (the shader writes these straight out, no colour management).
const rgb = (hex: number): [number, number, number] => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
const INK_LAYERS = [0x0d0d0d, 0x2e2c29, 0x55524d, 0x86817a].map(rgb);
const RED_LAYERS = [0xe02424, 0xc01d1d, 0x9e1818, 0x7a1313].map(rgb);

const vertexShader = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aTarget;
  attribute vec3 aGrid;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aDelay;
  attribute float aSpin;
  attribute float aTextAlpha;
  attribute float aGridAlpha;
  attribute float aSDelay;

  uniform float uTime;
  uniform float uScatter;
  uniform float uPR;
  uniform float uDist;
  uniform float uWave;

  varying vec3 vColor;
  varying float vAlpha;

  const vec3 GRID_COL = vec3(0.051);

  float easeOutCubic(float x) { return 1.0 - pow(1.0 - x, 3.0); }
  float easeInOutCubic(float x) { return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0; }

  void main() {
    float a = clamp((uTime - aDelay) / 1.05, 0.0, 1.0);
    float e = easeOutCubic(a);
    vec3 p = mix(aStart, aTarget, e);

    // spiral in around the vertical axis; exactly on target when e = 1
    float ang = (1.0 - e) * aSpin;
    float c = cos(ang);
    float s0 = sin(ang);
    p = vec3(c * p.x + s0 * p.z, p.y, -s0 * p.x + c * p.z);

    float s = easeInOutCubic(clamp((uScatter - aSDelay) / 0.7, 0.0, 1.0));

    // idle ripple through the word once it has formed
    p.z += sin(uTime * 2.4 - aTarget.x * 0.012) * uWave * e * (1.0 - s);

    p = mix(p, aGrid, s);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = mix(aSize, 1.9, s) * uPR * (uDist / max(1.0, -mv.z));

    vColor = mix(aColor, GRID_COL, s);
    vAlpha = mix(aTextAlpha * smoothstep(0.0, 0.25, a), aGridAlpha, s);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = vAlpha * (1.0 - smoothstep(0.4, 0.5, d));
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function shuffle<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function createDotSplash(canvas: HTMLCanvasElement, text: string, font: FontInfo): DotSplash | null {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const word = sampleWord(text, font, { maxWidth: W * 0.84, maxFs: Math.min(230, H * 0.3) });
  if (!word) return null;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(W, H, false);
  renderer.setClearColor(0x000000, 0);

  const fov = 40;
  const dist = H / 2 / Math.tan((fov * Math.PI) / 360);
  const camera = new PerspectiveCamera(fov, W / H, 1, dist * 6);
  camera.position.z = dist;

  // --- word particles (front face + extruded edge layers) -------------------
  const { samples, cx, cy, fs, step } = word;
  const layerGap = fs * 0.022;
  const yLift = H * 0.02;
  type P = { tx: number; ty: number; tz: number; col: [number, number, number] };
  const textPts: P[] = [];
  for (const s of samples) {
    const tx = s.x - cx + (Math.random() - 0.5) * step * 0.2;
    const ty = -(s.y - cy) + yLift + (Math.random() - 0.5) * step * 0.2;
    const layers = s.edge ? INK_LAYERS.length : 1;
    for (let l = 0; l < layers; l++) {
      textPts.push({ tx, ty, tz: -l * layerGap, col: (s.red ? RED_LAYERS : INK_LAYERS)[l] });
    }
  }

  // --- hero grid (same layout and vignette as DotField + hero gradient) -----
  type G = { gx: number; gy: number; ga: number };
  const grid: G[] = [];
  for (let gy = GRID_START; gy < H; gy += GRID_SPACING) {
    for (let gx = GRID_START; gx < W; gx += GRID_SPACING) {
      const nx = (gx - W / 2) / (W / 2);
      const ny = (gy - H / 2) / (H / 2);
      const d = Math.hypot(nx, ny) / Math.SQRT2;
      grid.push({ gx: gx - W / 2, gy: H / 2 - gy, ga: 0.14 * Math.max(0, 1 - d / 0.78) });
    }
  }
  shuffle(grid);

  const N = Math.max(textPts.length, grid.length);
  const aStart = new Float32Array(N * 3);
  const aTarget = new Float32Array(N * 3);
  const aGrid = new Float32Array(N * 3);
  const aColor = new Float32Array(N * 3);
  const aSize = new Float32Array(N);
  const aDelay = new Float32Array(N);
  const aSpin = new Float32Array(N);
  const aTextAlpha = new Float32Array(N);
  const aGridAlpha = new Float32Array(N);
  const aSDelay = new Float32Array(N);

  const R = Math.max(W, H);
  const dotSize = step * 0.78;
  for (let i = 0; i < N; i++) {
    const g = i < grid.length ? grid[i] : grid[(Math.random() * grid.length) | 0];
    aGrid.set([g.gx, g.gy, 0], i * 3);
    aGridAlpha[i] = i < grid.length ? g.ga : 0;
    aSDelay[i] = Math.random() * 0.25;

    if (i < textPts.length) {
      const t = textPts[i];
      // start somewhere on a wide shell around the word, kept off the lens
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      const r = R * (0.55 + Math.random() * 0.9);
      const sz = Math.min(dist * 0.5, Math.cos(ph) * r);
      aStart.set([Math.sin(ph) * Math.cos(th) * r, Math.sin(ph) * Math.sin(th) * r * 0.7, sz], i * 3);
      aTarget.set([t.tx, t.ty, t.tz], i * 3);
      aColor.set(t.col, i * 3);
      aSize[i] = dotSize;
      // land left → right with some scatter
      aDelay[i] = ((t.tx + W / 2) / W) * 0.55 + Math.random() * 0.35;
      aSpin[i] = (2 + Math.random() * 3) * (Math.random() < 0.5 ? -1 : 1);
      aTextAlpha[i] = 1;
    } else {
      // grid-only dot: sits on its grid spot, appears during the scatter
      aStart.set([g.gx, g.gy, 0], i * 3);
      aTarget.set([g.gx, g.gy, 0], i * 3);
      aColor.set(INK_LAYERS[0], i * 3);
      aSize[i] = 1.9;
      aTextAlpha[i] = 0;
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(aTarget, 3)); // used for bounds only
  geometry.setAttribute('aStart', new BufferAttribute(aStart, 3));
  geometry.setAttribute('aTarget', new BufferAttribute(aTarget, 3));
  geometry.setAttribute('aGrid', new BufferAttribute(aGrid, 3));
  geometry.setAttribute('aColor', new BufferAttribute(aColor, 3));
  geometry.setAttribute('aSize', new BufferAttribute(aSize, 1));
  geometry.setAttribute('aDelay', new BufferAttribute(aDelay, 1));
  geometry.setAttribute('aSpin', new BufferAttribute(aSpin, 1));
  geometry.setAttribute('aTextAlpha', new BufferAttribute(aTextAlpha, 1));
  geometry.setAttribute('aGridAlpha', new BufferAttribute(aGridAlpha, 1));
  geometry.setAttribute('aSDelay', new BufferAttribute(aSDelay, 1));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: true,
    depthWrite: true,
    uniforms: {
      uTime: { value: 0 },
      uScatter: { value: 0 },
      uPR: { value: dpr },
      uDist: { value: dist },
      uWave: { value: fs * 0.03 },
    },
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const group = new Group();
  group.add(points);
  const scene = new Scene();
  scene.add(group);

  let raf = 0;
  let t0 = 0;
  let disposed = false;

  const frame = (now: number) => {
    if (disposed) return;
    const t = (now - t0) / 1000;
    const { assembleEnd, scatterStart, scatterEnd } = SPLASH_TIMING;

    material.uniforms.uTime.value = t;
    material.uniforms.uScatter.value = Math.max(0, t - scatterStart);

    // camera-like move of the whole cloud: angled → facing, then flat for the grid
    const p = easeOutCubic(clamp01(t / (assembleEnd + 0.3)));
    const flat = easeInOutCubic(clamp01((t - scatterStart) / 0.6));
    const sway = Math.sin(t * 1.3) * 0.05 * p;
    group.rotation.y = (-0.85 + 0.85 * p + sway) * (1 - flat);
    group.rotation.x = (0.55 - 0.47 * p) * (1 - flat);
    group.position.z = -R * 0.45 * (1 - p);

    renderer.render(scene, camera);
    if (t < scatterEnd + 0.6) raf = requestAnimationFrame(frame);
  };

  const onResize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', onResize);

  // Draw the empty first frame right away so the canvas is ready.
  renderer.render(scene, camera);

  return {
    start() {
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
