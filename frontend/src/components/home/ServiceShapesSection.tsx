import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { SERVICES_DATA, SERVICE_TAGS } from '../../config/constants';
import { SectionLabel } from '../ui/Reveal';
import { DotMorph } from '../ui/DotMorph';

const EASE = [0.7, 0, 0.2, 1] as const;
const COUNT = SERVICES_DATA.length;
// a little hold at the start and end of the pinned scroll
const LEAD = 0.3;
const toPosition = (p: number) => Math.min(COUNT - 1, Math.max(0, p * (COUNT - 1 + LEAD * 2) - LEAD));
const toProgress = (pos: number) => (pos + LEAD) / (COUNT - 1 + LEAD * 2);

/**
 * Pinned scroll scene: one cloud of dots reshapes into an icon for each
 * service (browser, phone, chip, neural net, growth chart) as you scroll,
 * with the matching service copy beside it.
 */
export function ServiceShapesSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const position = useTransform(scrollYProgress, toPosition);
  const [active, setActive] = useState(0);

  useMotionValueEvent(position, 'change', (v) => {
    const i = Math.round(v);
    setActive((prev) => (prev === i ? prev : i));
  });

  const jumpTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + toProgress(i) * travel, behavior: 'smooth' });
  };

  const service = SERVICES_DATA[active];

  return (
    <section ref={ref} id="services" className="theme-light relative" style={{ height: `${COUNT * 90 + 40}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10 md:pt-28">
        <div className="flex items-center justify-between">
          <SectionLabel index="02">services</SectionLabel>
          <span className="label tabular-nums">
            {String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-6 md:grid-cols-12 md:grid-rows-1 md:items-center md:gap-10">
          {/* the dots */}
          <div className="relative h-full min-h-0 md:order-2 md:col-span-7">
            <DotMorph position={position} />
          </div>

          {/* the copy for the current shape */}
          <div className="md:order-1 md:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="label text-accent">{String(active + 1).padStart(2, '0')}</p>
                <h3 className="display mt-3 text-5xl md:text-7xl">{service.title.toLowerCase()}</h3>
                <p className="mt-4 max-w-md text-sm text-muted md:text-base">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SERVICE_TAGS[service.title]?.map((t) => (
                    <span key={t} className="label rounded-full border border-fg/15 px-3 py-1 text-fg/70">
                      {t}
                    </span>
                  ))}
                </div>
                <Link to={service.link} className="btn-pill mt-7 hidden md:inline-flex">
                  <span>explore {service.title.toLowerCase()}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* progress: one tick per service, click to jump */}
        <div className="mt-6 grid grid-cols-5 gap-2">
          {SERVICES_DATA.map((s, i) => (
            <button key={s.title} onClick={() => jumpTo(i)} className="group text-left" aria-label={`Show ${s.title}`}>
              <span className="block h-px w-full bg-fg/15">
                <span
                  className={`block h-px origin-left bg-accent transition-transform duration-500 ${
                    i <= active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </span>
              <span
                className={`label mt-2 hidden transition-colors md:block ${
                  i === active ? 'text-fg' : 'group-hover:text-fg'
                }`}
              >
                {s.title.toLowerCase()}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
