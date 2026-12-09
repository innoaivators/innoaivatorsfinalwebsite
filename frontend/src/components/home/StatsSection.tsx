import React, { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';
import { STATS_DATA } from '../../config/constants';
import { FadeUp, SectionLabel } from '../ui/Reveal';

const CountUp: React.FC<{
  target: number;
  duration?: number;
  className?: string;
}> = ({ target, duration = 2, className }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
      onComplete: () => setCurrent(target),
    });
    return () => controls.stop();
  }, [inView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {current.toLocaleString('en-US')}
    </span>
  );
};

export function StatsSection() {
  return (
    <section className="theme-red px-5 py-24 md:px-10">
      <SectionLabel index="03" className="mb-12">
        by the numbers
      </SectionLabel>
      <div className="grid grid-cols-2 border-t border-fg/30 md:grid-cols-4">
        {STATS_DATA.map((stat, i) => (
          <FadeUp
            key={stat.label}
            delay={i * 0.08}
            className="border-b border-fg/30 py-8 pr-4 even:border-l even:pl-4 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:even:pl-6"
          >
            <span className="label">{String(i + 1).padStart(2, '0')}</span>
            <div className="mt-6 flex items-start">
              <CountUp target={stat.value} duration={stat.duration} className="display tabular-nums text-7xl md:text-[8vw]" />
              <span className="accent-serif ml-1 text-4xl text-accent md:text-6xl">{stat.suffix}</span>
            </div>
            <p className="mt-3 text-sm text-fg/80">{stat.label}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
