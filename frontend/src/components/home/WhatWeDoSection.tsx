import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { WHAT_WE_DO_DATA } from '../../config/constants';
import { FadeUp, SectionLabel } from '../ui/Reveal';

const STATEMENT =
  'We guide digital growth from discovery to acceleration — uncovering opportunities, crafting immersive experiences and engineering resilient platforms that let ambitious teams lead their industries.';

// Words rendered in the serif accent face
const ACCENT = new Set(['discovery', 'acceleration', 'immersive', 'resilient', 'lead']);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const clean = word.replace(/[^a-z]/gi, '').toLowerCase();
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${ACCENT.has(clean) ? 'accent-serif text-accent' : ''}`}>
      {word}
    </motion.span>
  );
}

export function WhatWeDoSection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = STATEMENT.split(' ');

  return (
    <section id="approach" className="relative scroll-mt-20 px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="01">approach</SectionLabel>
        </div>
        <p ref={ref} className="text-[8.5vw] font-medium leading-[1.02] tracking-[-0.04em] md:text-[4.6vw] lg:col-span-9">
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </div>

      <div className="mt-24 grid border-t border-fg/10 sm:grid-cols-2 lg:grid-cols-4">
        {WHAT_WE_DO_DATA.map((item, i) => (
          <FadeUp
            key={item.title}
            delay={i * 0.08}
            className="group relative border-b border-fg/10 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
          >
            <div className="flex items-center justify-between">
              <span className="label">{String(i + 1).padStart(2, '0')} · step</span>
              <item.icon className="h-5 w-5 text-muted transition-colors duration-500 group-hover:text-accent" />
            </div>
            <h3 className="display mt-10 text-5xl md:text-6xl">
              {item.title.toLowerCase()}
              <span className="text-accent">.</span>
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{item.description}</p>
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
