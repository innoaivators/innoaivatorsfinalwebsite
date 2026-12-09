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
<<<<<<< HEAD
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
=======
    return (
        <section className="relative bg-[#0a0a0a] border-y border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-sm uppercase tracking-[0.3em] text-secondary-silver/70">What We Do</p>
                        <h2 className="mt-4 text-4xl md:text-5xl font-bold text-secondary-silver">We guide digital growth from discovery to acceleration</h2>
                        <p className="mt-6 text-lg text-gray-300 max-w-xl">
                            Our multidisciplinary teams uncover opportunities, craft immersive experiences, and build resilient platforms that empower organizations to lead in their industries.
                        </p>
                    </motion.div>
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        {WHAT_WE_DO_DATA.map((item) => (
                            <div
                                key={item.title}
                                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900/70 to-black/80 p-6 border border-white/10 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.85)]"
                            >
                                <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-secondary-silver/10 text-secondary-silver">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-gray-300">{item.description}</p>
                                <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />
                            </div>
                        ))}
                    </motion.div>
                </div>
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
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
