import { useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Flag } from 'lucide-react';

import { SEO } from '../SEO';
import { LazyLottie } from '../LazyLottie';
import { Marquee } from '../ui/Marquee';
import { FadeUp, LineReveal, SectionLabel } from '../ui/Reveal';
import { Monitor } from '../ui/Monitor';
import { SERVICE_LINKS } from '../../config/constants';

const EASE = [0.7, 0, 0.2, 1] as const;

type Icon = ComponentType<{ className?: string }>;

export interface ServicePageData {
  path: string;
  seo: { title: string; description: string; canonical: string };
  eyebrow: string;
  /** Headline: plain lines, then one red serif line */
  title: { lines: string[]; accent: string };
  lead: string;
  metrics: { value: string; label: string }[];
  animation: string;
  technologies: string[];
  why?: { subject: string; answer: string };
  capabilities: { eyebrow: string; heading: string; sub: string };
  features: { icon: Icon; title: string; description: string }[];
  process: { eyebrow: string; heading: string; steps: { title: string; description: string }[] };
  cta: { heading: string; accent: string; body: string; button: string };
}

export function ServicePage({ data }: { data: ServicePageData }) {
  const idx = SERVICE_LINKS.findIndex((s) => s.path === data.path);
  const number = String(idx + 1).padStart(2, '0');
  const next = SERVICE_LINKS[(idx + 1) % SERVICE_LINKS.length];

  return (
    <div>
      <SEO {...data.seo} />
      <Hero data={data} number={number} />
      <TechBand technologies={data.technologies} />
      {data.why && <Why subject={data.why.subject} answer={data.why.answer} />}
      <Capabilities data={data} />
      <Process data={data} />
      <Cta cta={data.cta} />
      <NextService name={next.name} path={next.path} number={String(((idx + 1) % SERVICE_LINKS.length) + 1).padStart(2, '0')} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Hero({ data, number }: { data: ServicePageData; number: string }) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 md:px-10 md:pt-40">
      <motion.div
        className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-fg/15 pb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <Link to="/#services" className="label link-draw">
          services
        </Link>
        <span className="label">/</span>
        <span className="label text-fg">
          {number} — {data.eyebrow}
        </span>
        <span className="label ml-auto hidden items-center gap-2 md:flex">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" /> now booking
        </span>
      </motion.div>

      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LineReveal
            as="h1"
            immediate
            delay={0.15}
            className="display text-[15vw] md:text-[9vw] lg:text-[7.4vw]"
            lines={[...data.title.lines, <span key="accent" className="accent-serif text-accent">{data.title.accent}</span>]}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
          >
            <p className="mt-8 max-w-xl text-lg leading-snug text-fg/80 md:text-xl">{data.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-pill btn-solid">
                <span>start a project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href="#process" className="btn-pill">
                <span>our process</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mx-auto w-full max-w-[520px] lg:col-span-5"
          initial={{ opacity: 0, rotate: 6, y: 40 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: EASE }}
        >
          <Monitor withFigure className="ml-[14%]">
            <LazyLottie
              animationPath={data.animation}
              priority
              className="h-full w-full grayscale contrast-125"
            />
            <div className="pointer-events-none absolute inset-0 bg-signal opacity-20 mix-blend-screen" />
          </Monitor>
        </motion.div>
      </div>

      {/* Metrics */}
      <div className="mt-16 grid grid-cols-3 border-t border-fg/15">
        {data.metrics.map((m, i) => (
          <motion.div
            key={m.label}
            className="border-fg/15 py-6 pr-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4 md:[&:not(:first-child)]:pl-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.1 }}
          >
            <p className="display text-4xl md:text-7xl">{m.value}</p>
            <p className="label mt-3">{m.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TechBand({ technologies }: { technologies: string[] }) {
  return (
    <div className="theme-dark py-6">
      <Marquee duration={40}>
        {technologies.map((t) => (
          <span key={t} className="flex items-center">
            <span className="mx-6 whitespace-nowrap text-2xl font-medium tracking-[-0.03em] md:text-4xl">{t}</span>
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function Why({ subject, answer }: { subject: string; answer: string }) {
  return (
    <section className="px-5 py-28 md:px-10 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="01">the why</SectionLabel>
          <LineReveal
            className="display mt-8 text-6xl md:text-7xl"
            lines={[
              'why do i',
              'need',
              <span key="s" className="accent-serif text-accent">
                {subject}?
              </span>,
            ]}
          />
        </div>
        <FadeUp className="lg:col-span-7 lg:pt-16">
          <p className="text-2xl font-medium leading-[1.25] tracking-[-0.02em] md:text-[2.1rem]">
            <span className="float-left mr-3 mt-1 flex h-14 w-14 items-center justify-center rounded-full bg-accent font-serif text-4xl italic text-on-accent md:h-16 md:w-16">
              {answer.charAt(0)}
            </span>
            {answer.slice(1)}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

function Capabilities({ data }: { data: ServicePageData }) {
  return (
    <section className="px-5 pb-28 md:px-10 md:pb-36">
      <div className="mb-14 flex flex-col justify-between gap-6 border-t border-fg/15 pt-10 md:flex-row md:items-end">
        <div>
          <SectionLabel index="02">{data.capabilities.eyebrow}</SectionLabel>
          <LineReveal className="display mt-6 text-6xl md:text-8xl" lines={[data.capabilities.heading.toLowerCase()]} />
        </div>
        <p className="max-w-sm text-muted">{data.capabilities.sub}</p>
      </div>

      <div className="grid border-l border-t border-fg/15 sm:grid-cols-2 lg:grid-cols-3">
        {data.features.map((f, i) => (
          <FadeUp key={f.title} delay={(i % 3) * 0.08} className="h-full">
            <div
              data-cursor="✦"
              className="group relative flex h-full min-h-[300px] flex-col overflow-hidden border-b border-r border-fg/15 p-7 md:p-9"
            >
              {/* red flood on hover */}
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100" />
              <div className="relative flex items-start justify-between">
                <span className="label transition-colors group-hover:text-white/80">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/15 transition-all duration-500 group-hover:rotate-[-12deg] group-hover:border-white group-hover:bg-white">
                  <f.icon className="h-5 w-5 text-fg transition-colors group-hover:text-signal" />
                </span>
              </div>
              <h3 className="relative mt-auto pt-16 text-3xl font-medium tracking-[-0.03em] transition-colors group-hover:text-white">
                {f.title.toLowerCase()}
              </h3>
              <p className="relative mt-3 text-muted transition-colors group-hover:text-white/85">{f.description}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

const MAP_COORDS = [
  "09°55'N · 78°07'E",
  "09°57'N · 78°11'E",
  "10°02'N · 78°14'E",
  "10°08'N · 78°19'E",
];

const WAYPOINT_TAGS = ['origin', 'blueprint', 'execution', 'launch'];

function Process({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 52%'] });
  const pathProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const steps = data.process.steps.map((s) => ({ ...s, title: s.title.replace(/^\d+\.\s*/, '') }));

  return (
    <section id="process" className="theme-dark scroll-mt-20 px-5 py-28 md:px-10 md:py-36">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="03">{data.process.eyebrow}</SectionLabel>
        </div>
        <LineReveal
          className="display text-6xl md:text-8xl lg:col-span-8"
          lines={data.process.heading.toLowerCase().split('\n')}
        />
      </div>

      {/* Interactive Cartographic Route Map */}
      <div
        ref={ref}
        className="relative mt-16 overflow-hidden rounded-3xl border border-fg/15 bg-[#111111] p-5 md:p-8 lg:p-10"
      >
        {/* Subtle map coordinate grid + topographic contour backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(245,243,238,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <svg
          aria-hidden
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        >
          <path
            d="M-40 390 C 210 310, 320 450, 580 350 C 820 260, 960 410, 1240 280"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-40 140 C 240 60, 410 190, 670 90 C 900 10, 1040 160, 1240 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="1060" cy="120" r="140" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="160" cy="400" r="110" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        </svg>

        {/* Map HUD Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-fg/10 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-fg/15 bg-fg/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/80">
              <Compass className="h-3.5 w-3.5 text-accent" />
              route map · {String(steps.length).padStart(2, '0')} stops
            </span>
            <div className="hidden items-center gap-1 sm:flex">
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    active === i
                      ? 'bg-accent text-on-accent'
                      : 'text-muted hover:bg-fg/10 hover:text-fg'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="hidden md:inline">{MAP_COORDS[active % MAP_COORDS.length]}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-fg">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
              pin {String(active + 1).padStart(2, '0')} · {steps[active]?.title.toLowerCase()}
            </span>
          </div>
        </div>

        {/* Desktop Serpentine Route Map (lg+) */}
        <div className="relative z-10 mt-10 hidden lg:block">
          {/* Upper Row: Stations 01 & 03 */}
          <div className="grid grid-cols-4">
            {steps.map((s, i) => {
              const isUpper = i % 2 === 0;
              const isActive = active === i;
              if (!isUpper) {
                return (
                  <div key={s.title} className="flex flex-col items-center justify-end px-3 pb-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                      {i === steps.length - 1 ? 'destination ↓' : `stop ${String(i + 1).padStart(2, '0')} ↓`}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-fg/35">{MAP_COORDS[i % MAP_COORDS.length]}</span>
                  </div>
                );
              }
              return (
                <div key={s.title} className="flex flex-col justify-end px-3">
                  <MapStationCard
                    step={s}
                    index={i}
                    tag={WAYPOINT_TAGS[i % WAYPOINT_TAGS.length]}
                    active={isActive}
                    onSelect={() => setActive(i)}
                  />
                </div>
              );
            })}
          </div>

          {/* Middle Winding Route Corridor */}
          <div className="relative h-28 w-full">
            {/* Vertical dashed stems connecting upper/lower cards to pins */}
            {steps.map((s, i) => {
              const isUpper = i % 2 === 0;
              const isActive = active === i;
              return (
                <span
                  key={`stem-${s.title}`}
                  aria-hidden
                  style={{ left: `${12.5 + i * 25}%` }}
                  className={`absolute -translate-x-1/2 border-l border-dashed transition-colors duration-300 ${
                    isUpper ? 'top-0 h-[23%]' : 'bottom-0 h-[23%]'
                  } ${isActive ? 'border-accent' : 'border-fg/25'}`}
                />
              );
            })}

            {/* Winding Cubic-Bezier Route SVG */}
            <svg
              aria-hidden
              viewBox="0 0 1200 112"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Faint full planned route */}
              <path
                d="M 40 26 L 150 26 C 285 26, 315 86, 450 86 C 585 86, 615 26, 750 26 C 885 26, 915 86, 1050 86 L 1160 86"
                fill="none"
                stroke="rgba(245,243,238,0.2)"
                strokeWidth="2"
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
              />
              {/* Scroll-drawn active red route */}
              <motion.path
                d="M 150 26 C 285 26, 315 86, 450 86 C 585 86, 615 26, 750 26 C 885 26, 915 86, 1050 86"
                fill="none"
                stroke="#E02424"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: pathProgress }}
              />
            </svg>

            {/* Circular Station Pins placed precisely on curve vertices */}
            {steps.map((s, i) => {
              const isUpper = i % 2 === 0;
              const isActive = active === i;
              return (
                <button
                  key={`pin-${s.title}`}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-label={`Select step ${i + 1}: ${s.title}`}
                  data-cursor="pin"
                  style={{
                    left: `${12.5 + i * 25}%`,
                    top: isUpper ? '23.2%' : '76.8%',
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute inset-0 -m-2.5 animate-ping rounded-full bg-accent/30 will-change-transform"
                    />
                  )}
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-white bg-accent text-on-accent shadow-[0_0_24px_rgba(224,36,36,0.55)]'
                        : 'border-fg/30 bg-[#141414] text-fg group-hover:border-accent group-hover:scale-105'
                    }`}
                  >
                    {i === steps.length - 1 ? <Flag className="h-4 w-4" /> : String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Lower Row: Stations 02 & 04 */}
          <div className="grid grid-cols-4">
            {steps.map((s, i) => {
              const isLower = i % 2 === 1;
              const isActive = active === i;
              if (!isLower) {
                return (
                  <div key={s.title} className="flex flex-col items-center justify-start px-3 pt-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                      {i === 0 ? '↑ origin · 00 km' : `↑ checkpoint ${String(i + 1).padStart(2, '0')}`}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-fg/35">{MAP_COORDS[i % MAP_COORDS.length]}</span>
                  </div>
                );
              }
              return (
                <div key={s.title} className="flex flex-col justify-start px-3">
                  <MapStationCard
                    step={s}
                    index={i}
                    tag={WAYPOINT_TAGS[i % WAYPOINT_TAGS.length]}
                    active={isActive}
                    onSelect={() => setActive(i)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Trail Map (< lg) */}
        <div className="relative z-10 mt-8 lg:hidden">
          <div className="relative pl-12">
            {/* Vertical dashed trail + scroll-drawn red track */}
            <div aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px border-l border-dashed border-fg/25" />
            <motion.div
              aria-hidden
              style={{ scaleY: pathProgress }}
              className="absolute bottom-6 left-[19px] top-6 w-[2px] origin-top bg-accent will-change-transform"
            />

            <ol className="space-y-6">
              {steps.map((s, i) => {
                const isActive = active === i;
                return (
                  <li key={s.title} className="relative">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Select step ${i + 1}: ${s.title}`}
                      className={`absolute -left-12 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs transition-all duration-300 ${
                        isActive
                          ? 'border-white bg-accent text-on-accent shadow-[0_0_20px_rgba(224,36,36,0.45)]'
                          : 'border-fg/30 bg-[#141414] text-fg'
                      }`}
                    >
                      {i === steps.length - 1 ? <Flag className="h-3.5 w-3.5" /> : String(i + 1).padStart(2, '0')}
                    </button>
                    <MapStationCard
                      step={s}
                      index={i}
                      tag={WAYPOINT_TAGS[i % WAYPOINT_TAGS.length]}
                      active={isActive}
                      onSelect={() => setActive(i)}
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapStationCard({
  step,
  index,
  tag,
  active,
  onSelect,
}: {
  step: { title: string; description: string };
  index: number;
  tag: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <FadeUp delay={index * 0.08}>
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={onSelect}
        data-cursor="view"
        className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
          active
            ? 'border-accent/70 bg-fg/[0.07] shadow-[0_10px_30px_-10px_rgba(224,36,36,0.28)]'
            : 'border-fg/15 bg-fg/[0.025] hover:border-fg/30 hover:bg-fg/[0.05]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {String(index + 1).padStart(2, '0')} · {tag}
          </span>
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              active ? 'bg-accent' : 'bg-fg/20 group-hover:bg-fg/50'
            }`}
          />
        </div>
        <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-fg md:text-2xl">
          {step.title.toLowerCase()}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
      </button>
    </FadeUp>
  );
}

function Cta({ cta }: { cta: ServicePageData['cta'] }) {
  return (
    <section className="theme-red relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[10vw] -top-[10vw] h-[40vw] w-[40vw] rounded-full border-[3vw] border-white/10"
      />
      <SectionLabel index="04">let&apos;s go</SectionLabel>
      <LineReveal
        className="display mt-8 text-[13vw] md:text-[8vw]"
        lines={[
          cta.heading.toLowerCase(),
          <span key="a" className="accent-serif text-ink">
            {cta.accent}
          </span>,
        ]}
      />
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="max-w-lg text-lg text-white/90">{cta.body}</p>
        <Link
          to="/contact"
          data-cursor="go"
          className="group inline-flex items-center gap-4 self-start rounded-full bg-white px-8 py-5 text-lg font-medium text-ink transition-colors hover:bg-ink hover:text-white"
        >
          {cta.button.toLowerCase()}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

function NextService({ name, path, number }: { name: string; path: string; number: string }) {
  return (
    <Link
      to={path}
      data-cursor="next"
      className="group block border-t border-fg/15 px-5 py-16 md:px-10 md:py-24"
    >
      <p className="label mb-4">next service — {number}</p>
      <div className="flex items-center justify-between gap-6">
        <span className="display text-[12vw] transition-colors duration-500 group-hover:text-accent md:text-[8vw]">
          {name.toLowerCase()}
        </span>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-all duration-500 group-hover:-rotate-45 group-hover:bg-signal md:h-28 md:w-28">
          <ArrowRight className="h-6 w-6 md:h-10 md:w-10" />
        </span>
      </div>
    </Link>
  );
}
