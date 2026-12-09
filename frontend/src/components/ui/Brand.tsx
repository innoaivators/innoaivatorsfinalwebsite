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
 * Crisp transparent-background vector logo mark (human figure + slanted monitor + VA).
 * On dark surfaces pass `tile` to mount it on a light card.
 */
export function LogoMark({ className = '', tile = false }: { className?: string; tile?: boolean }) {
  const svg = (
    <svg
      viewBox="6 11 163 119"
      width="163"
      height="119"
      role="img"
      aria-label="Innoaivators logo"
      className={tile ? 'h-full w-full' : className}
      shapeRendering="geometricPrecision"
    >
      {/* Red human figure ("i") */}
      <circle cx="59" cy="26" r="12" fill="#E02424" />
      <path
        d="M 44 42 C 51 42, 56 46, 59 53 L 66 67 C 68 71, 70 72.5, 75 72.5 L 91.5 72.5 C 96 72.5, 96 80.5, 91.5 80.5 L 66 80.5 C 59 80.5, 55 78, 51.5 71.5 L 45 60.5 C 44 59, 43 60, 43.5 62 L 45.5 76 C 46 80, 44.5 85, 43 90 L 31.5 122 C 30.5 125.5, 28 126.5, 24 126.5 L 14 126.5 C 10 126.5, 9 123.5, 10.5 118.5 L 29.5 55 C 32.5 46, 37.5 42, 44 42 Z"
        fill="#E02424"
      />

      {/* Slanted monitor bezel (hollow screen via evenodd) & pedestal stand */}
      <path
        fillRule="evenodd"
        fill="#0D0D0D"
        d="M 94 25 L 159.5 25 C 161.8 25, 162.6 26.4, 161.9 28.6 L 151.3 63.8 C 150.7 65.7, 149.2 66.8, 147 66.8 L 80 66.8 C 77.7 66.8, 76.9 65.4, 77.6 63.2 L 89.2 28 C 89.9 26.1, 91.6 25, 94 25 Z M 95.5 29.8 L 84.5 62.2 L 144.8 62.2 L 154.8 29.8 Z"
      />
      <path
        fill="#0D0D0D"
        d="M 110.5 66.5 L 127 66.5 L 128 74.5 L 131 77.5 C 131.5 78.2, 130.8 78.8, 129.5 78.8 L 105.5 78.8 C 104.2 78.8, 103.5 78.2, 104.2 77.4 L 108 74.5 Z"
      />

      {/* Dashed keyboard rows */}
      <g fill="#0D0D0D">
        <polygon points="88,83.5 93.5,83.5 92.8,85.4 87.3,85.4" />
        <polygon points="96,83.5 101.5,83.5 100.8,85.4 95.3,85.4" />
        <polygon points="104,83.5 112.5,83.5 111.8,85.4 103.3,85.4" />
        <polygon points="81.5,86.6 87.5,86.6 86.8,88.6 80.8,88.6" />
        <polygon points="90,86.6 96.5,86.6 95.8,88.6 89.3,88.6" />
        <polygon points="99,86.6 109.5,86.6 108.8,88.6 98.3,88.6" />
      </g>

      {/* Bold slanted "VA" */}
      <path
        fill="#0D0D0D"
        d="M 54.5 87 L 69.8 89.3 C 70.7 89.4, 71.3 90.1, 71.7 91 L 82.6 111 L 95.2 92.5 C 95.8 91.7, 96.6 91.4, 97.6 91.4 L 106 91.4 C 107.2 91.4, 107.6 92.3, 106.9 93.4 L 85.8 125.2 C 85.1 126.2, 84.2 126.6, 83 126.6 L 74.8 126.6 C 73.7 126.6, 73 125.9, 72.5 124.8 L 53.3 88.6 C 52.8 87.6, 53.4 86.8, 54.5 87 Z"
      />
      <path
        fillRule="evenodd"
        fill="#0D0D0D"
        d="M 119 85 L 141.2 85 C 142.3 85, 143.1 85.5, 143.7 86.5 L 164.6 124.8 C 165.2 125.9, 164.6 126.6, 163.3 126.6 L 153.6 126.6 C 152.5 126.6, 151.7 126.1, 151.1 125.1 L 145.6 116.8 L 111.8 116.8 L 105.6 125.2 C 104.9 126.1, 104.1 126.6, 102.9 126.6 L 93.8 126.6 C 92.6 126.6, 92.1 125.8, 92.8 124.6 L 116.8 86.4 C 117.4 85.4, 118.1 85, 119 85 Z M 129.2 91.4 L 117.8 109.6 L 140.4 109.6 Z"
      />
    </svg>
  );

  if (tile) {
    return (
      <span className={`inline-flex items-center justify-center rounded-xl bg-white p-2 ${className}`}>
        {svg}
      </span>
    );
  }
  return svg;
}
