import { useEffect, useState, type ReactNode } from 'react';

/**
 * The computer from the logo, drawn in CSS: a thick ink-outlined screen,
 * tilted, with a dashed keyboard beneath. Children render on the screen.
 * Optionally the red figure (the logo's "i") stands beside it, typing.
 */
export function Monitor({
  children,
  className = '',
  withFigure = false,
  tilt = -6,
}: {
  children: ReactNode;
  className?: string;
  withFigure?: boolean;
  tilt?: number;
}) {
  return (
    <div className={`relative ${className}`}>
      {withFigure && <Figure className="absolute -left-[22%] bottom-[2%] h-[78%]" />}
      <div style={{ transform: `perspective(1200px) rotateY(${tilt * 2}deg) rotate(${tilt / 2}deg)` }}>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6%/8%] border-[6px] border-ink bg-white shadow-[12px_12px_0_0_rgba(13,13,13,0.9)] md:border-[8px]">
          {children}
        </div>
        {/* keyboard: three rows of dashes, like the logo */}
        <div className="mx-auto mt-3 w-[78%] -skew-x-[30deg] space-y-1.5" aria-hidden>
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex justify-center gap-1.5" style={{ paddingLeft: `${r * 8}%` }}>
              {Array.from({ length: 9 - r }).map((_, k) => (
                <span key={k} className="h-1.5 flex-1 rounded-sm bg-ink" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The red figure from the logo, simplified: head + leaning body + arm. */
export function Figure({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 120" className={className} aria-hidden>
      <circle cx="22" cy="14" r="11" fill="#E02424" />
      <path
        d="M14 32 C 22 30, 30 34, 32 44 L 52 58 C 56 61, 53 67, 48 65 L 33 57 L 32 112 C 32 118, 18 118, 18 112 L 16 70 C 12 60, 8 40, 14 32 Z"
        fill="#E02424"
        style={{ transformOrigin: '24px 60px', animation: 'figure-lean 0.8s ease-in-out infinite' }}
        className="will-change-transform"
      />
    </svg>
  );
}

const SCRIPT = [
  { t: '$ innoaivators init --idea "yours"', c: 'text-ink' },
  { t: '→ discovering the opportunity…', c: 'text-ink/60' },
  { t: '→ designing the experience…', c: 'text-ink/60' },
  { t: '→ building with ai + code…', c: 'text-ink/60' },
  { t: '✓ shipped. elevated.', c: 'text-signal' },
];

/** A terminal that types the studio's process, line by line, on loop. */
export function TypingTerminal() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLine(SCRIPT.length - 1);
      setChars(SCRIPT[SCRIPT.length - 1].t.length);
      return;
    }
    const current = SCRIPT[line].t;
    let delay = 38;
    let next = () => setChars((c) => c + 1);
    if (chars >= current.length) {
      delay = line === SCRIPT.length - 1 ? 2600 : 420;
      next = () => {
        if (line === SCRIPT.length - 1) {
          setLine(0);
        } else {
          setLine((l) => l + 1);
        }
        setChars(0);
      };
    }
    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [line, chars]);

  return (
    <div
      style={{ contain: 'layout style' }}
      className="flex h-full flex-col bg-white p-[6%] font-mono text-[clamp(9px,0.85vw,13px)] leading-relaxed"
    >
      <div className="mb-[5%] flex items-center gap-1.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-signal" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="ml-auto text-[0.85em] text-ink/40">studio.sh</span>
      </div>
      {SCRIPT.slice(0, line + 1).map((s, i) => (
        <p key={i} className={s.c}>
          {i < line ? s.t : s.t.slice(0, chars)}
          {i === line && <span className="ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] animate-blink bg-signal" />}
        </p>
      ))}
    </div>
  );
}
