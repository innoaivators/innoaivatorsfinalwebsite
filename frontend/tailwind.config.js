// Theme colours come from CSS variables (see index.css) so any section can
// flip to the dark or red theme with a single class: `theme-dark`, `theme-red`.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic, theme-aware
        bg: v('bg'),
        fg: v('fg'),
        muted: v('muted'),
        accent: v('accent'),
        'on-accent': v('on-accent'),

        // Fixed brand colours (from the logo)
        signal: '#E02424', // the red figure
        ink: '#0D0D0D', // the black screen + "VA"
        paper: '#F5F3EE', // the white ground, warmed slightly

        // Legacy tokens, re-pointed so any untouched markup still fits the brand
        'primary-black': '#0D0D0D',
        'secondary-silver': '#F5F3EE',
        'primary-purple': '#E02424',
        'secondary-indigo': '#0D0D0D',
        'border-purple': '#E02424',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        type: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6%)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 30s) linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        type: 'type 0.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
