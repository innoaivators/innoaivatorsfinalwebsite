import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../config/constants';
import { SectionLabel } from '../ui/Reveal';

const EASE = [0.7, 0, 0.2, 1] as const;
const INTERVAL = 8000;

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS_DATA.length;
  const t = TESTIMONIALS_DATA[index];

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => go(1), INTERVAL);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  return (
    <section
      className="px-5 py-28 md:px-10 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-3">
          <SectionLabel index="06">kind words</SectionLabel>

          <div>
            <p className="display tabular-nums text-7xl">
              {String(index + 1).padStart(2, '0')}
              <span className="text-muted"> / {String(total).padStart(2, '0')}</span>
            </p>
            {/* progress */}
            <div className="mt-6 h-px w-full max-w-[200px] bg-fg/10">
              <motion.div
                key={`${index}-${paused}`}
                className="h-px w-full origin-left bg-accent will-change-transform"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: 'linear' }}
              />
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] lg:col-span-9 md:min-h-[480px]">
          <span className="accent-serif pointer-events-none absolute -left-2 -top-16 select-none text-[12rem] leading-none text-accent/90 md:-top-24 md:text-[18rem]">
            &ldquo;
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative pt-16 md:pt-20"
            >
              <blockquote className="text-3xl font-medium leading-[1.12] tracking-[-0.03em] md:text-5xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-10 flex flex-wrap items-center gap-4 border-t border-fg/10 pt-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fg font-mono text-sm uppercase text-on-accent">
                  {t.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <div>
                  <p className="text-lg font-medium capitalize">{t.name}</p>
                  <p className="label">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
