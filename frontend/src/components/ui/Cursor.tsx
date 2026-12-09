import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]';

/**
 * Custom cursor: a red dot (the logo's figure) that tracks the pointer, and a
 * ring that trails behind. The ring inverts against whatever it crosses, so it
 * reads on paper, ink and red sections alike. Elements with
 * `data-cursor="label"` turn it into a red disc with that label.
 * Only enabled on fine pointers (mouse/trackpad) without reduced motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    let raf = 0;
    let lastTime = 0;
    let visible = false;
    let lastTarget: EventTarget | null = null;
    let lastInteractive: HTMLElement | null = null;
    let lastHover = false;
    let lastLabel = '';

    const syncLabel = (target: HTMLElement | null) => {
      const nextHover = Boolean(target);
      const nextLabel = target?.dataset.cursor ?? '';
      if (nextHover !== lastHover) {
        lastHover = nextHover;
        setHovering(nextHover);
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      const op = next ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = op;
      if (ringRef.current) ringRef.current.style.opacity = op;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const ease = 1 - Math.exp(-16 * dt);

      ring.x += (mouse.x - ring.x) * ease;
      ring.y += (mouse.y - ring.y) * ease;

      const settled = Math.abs(mouse.x - ring.x) < 0.15 && Math.abs(mouse.y - ring.y) < 0.15;
      if (settled) {
        ring.x = mouse.x;
        ring.y = mouse.y;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      if (settled) {
        raf = 0;
        lastTime = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!visible) {
        ring.x = mouse.x;
        ring.y = mouse.y;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
        }
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      if (!raf) {
        lastTime = 0;
        raf = requestAnimationFrame(tick);
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        lastInteractive = (e.target as HTMLElement | null)?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null;
        syncLabel(lastInteractive);
      }
    };

    const onLeave = () => {
      lastTarget = null;
      lastInteractive = null;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onClick = () => {
      if (lastInteractive) {
        requestAnimationFrame(() => syncLabel(lastInteractive));
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('click', onClick);
      document.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  const size = (label ? 92 : hovering ? 56 : 32) * (pressed ? 0.85 : 1);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        style={{ opacity: 0 }}
        className={`pointer-events-none fixed left-0 top-0 z-[100] will-change-transform ${label ? '' : 'mix-blend-difference'}`}
      >
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-out ${
            label ? 'border-transparent bg-signal' : 'border-white/80 bg-transparent'
          }`}
          style={{ width: size, height: size }}
        >
          {label && <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white">{label}</span>}
        </div>
      </div>
      <div
        ref={dotRef}
        aria-hidden
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[101] will-change-transform"
      >
        <div
          className={`h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal transition-opacity ${
            label ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>
    </>
  );
}
