import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.7, 0, 0.2, 1] as const;

/**
 * Masked line reveal: each child line slides up from behind a clip.
 * Pass an array of strings/nodes; each becomes one line.
 */
export function LineReveal({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  as: Tag = 'h2',
  immediate = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  /** animate on mount instead of on scroll into view */
  immediate?: boolean;
}) {
  // The trigger lives on the (unclipped) parent: IntersectionObserver treats
  // the masked child spans as invisible, so they could never fire themselves.
  const M = motion[Tag] as typeof motion.div;
  const trigger = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } };

  return (
    <M className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.06em] ${lineClassName}`}>
          <motion.span
            className="block"
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 1, ease: EASE, delay: delay + i * 0.08 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

/** Simple fade-up on scroll. */
export function FadeUp({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Section index label, e.g. "(02) — services". */
export function SectionLabel({ index, children, className = '' }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-3 ${className}`}>
      <span className="text-accent">({index})</span>
      <span className="h-px w-8 bg-fg/25" />
      <span>{children}</span>
    </div>
  );
}
