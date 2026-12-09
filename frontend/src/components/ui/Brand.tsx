import logo from '@/assets/new logo.jpeg';

/**
 * The brand "i": a dotless i whose dot is the red figure from the logo.
 * Use inside any display text, e.g. <BrandText text="innovate," />.
 */
export function BrandI({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      ı
      <span
        aria-hidden
        className="absolute left-1/2 top-[0.04em] h-[0.19em] w-[0.19em] -translate-x-1/2 rounded-full bg-accent"
      />
    </span>
  );
}

/** Renders text, swapping every lowercase "i" for the brand i. */
export function BrandText({ text }: { text: string }) {
  const parts = text.split('i');
  return (
    <span aria-label={text}>
      <span aria-hidden>
        {parts.map((p, i) => (
          <span key={i}>
            {p}
            {i < parts.length - 1 && <BrandI />}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold lowercase tracking-[-0.04em] ${className}`}>
      <BrandText text="innoaivators" />
    </span>
  );
}

/**
 * The original logo image. Its white ground is removed with multiply, so it
 * sits cleanly on paper. On dark surfaces pass `tile` to place it on a card.
 */
export function LogoMark({ className = '', tile = false }: { className?: string; tile?: boolean }) {
  if (tile) {
    return (
      <span className={`inline-flex items-center justify-center rounded-xl bg-white p-1.5 ${className}`}>
        <img src={logo} alt="Innoaivators logo" className="h-full w-full object-contain" />
      </span>
    );
  }
  return <img src={logo} alt="Innoaivators logo" className={`object-contain mix-blend-multiply ${className}`} />;
}
