import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

import { DotField } from '../ui/DotField';
import { LineReveal } from '../ui/Reveal';
import { BrandText } from '../ui/Brand';
import { Monitor, TypingTerminal } from '../ui/Monitor';
import { CONTACT_INFO } from '../../config/constants';

const EASE = [0.7, 0, 0.2, 1] as const;

/** Live pointer readout, in the spirit of a technical HUD. Updates via ref + rAF with zero React re-renders. */
function PointerReadout() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let nextX = 0;
    let nextY = 0;
    let lastX = -1;
    let lastY = -1;

    const flush = () => {
      raf = 0;
      if (nextX !== lastX || nextY !== lastY) {
        lastX = nextX;
        lastY = nextY;
        if (ref.current) {
          ref.current.textContent = `x ${String(nextX).padStart(4, '0')} · y ${String(nextY).padStart(4, '0')}`;
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      nextX = Math.max(0, Math.round(e.clientX));
      nextY = Math.max(0, Math.round(e.clientY));
      if (!raf) raf = requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <span ref={ref} className="tabular-nums">
      x 0000 · y 0000
    </span>
  );
}

/** Circular rotating text badge with an arrow in the middle. */
function ScrollBadge() {
  const text = 'scroll to explore • innoaivators studio • ';
  return (
    <a
      href="#approach"
      aria-label="Scroll to explore"
      data-cursor="scroll"
      className="group relative flex h-32 w-32 items-center justify-center md:h-36 md:w-36"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow will-change-transform">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-fg font-mono uppercase" style={{ fontSize: 8.4, letterSpacing: 2.2 }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-500 group-hover:scale-110">
        <ArrowDown className="h-5 w-5" />
      </span>
    </a>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const monitorY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0">
        <DotField />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(var(--bg))_78%)]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 flex flex-1 flex-col px-5 pb-8 pt-28 md:px-10 md:pt-32">
        {/* Meta row */}
        <motion.div
          className="grid grid-cols-2 gap-4 border-b border-fg/15 pb-4 md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <span className="label text-fg">(00) — ai &amp; digital studio</span>
          <span className="label hidden md:block">human ideas · machine precision</span>
          <span className="label hidden md:block">{CONTACT_INFO.coords}</span>
          <span className="label hidden text-right md:block">
            <PointerReadout />
          </span>
        </motion.div>

        {/* Headline + the logo's computer */}
        <div className="relative flex flex-1 flex-col justify-center py-8">
          <LineReveal
            as="h1"
            immediate
            delay={0.2}
            className="display relative z-10 text-[18vw] md:text-[min(14vw,18.5vh)] lg:pr-[31vw]"
            lines={[
              <span key="a">
                <BrandText text="innovate," />
              </span>,
              <span key="b" className="block pl-[12vw]">
                <span className="accent-serif text-accent">create,</span>
              </span>,
              <span key="c" className="block text-right">
                elevate.
              </span>,
            ]}
          />

          <div className="pointer-events-none absolute right-[2vw] top-1/2 hidden w-[21vw] max-w-[360px] -translate-y-1/2 lg:block">
            <motion.div style={{ y: monitorY }}>
              <motion.div
                initial={{ opacity: 0, rotate: 8, y: 40 }}
                animate={{ opacity: 1, rotate: 0, y: 0 }}
                transition={{ delay: 0.7, duration: 1.2, ease: EASE }}
              >
                <Monitor withFigure>
                  <TypingTerminal />
                </Monitor>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid items-end gap-8 md:grid-cols-12">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: EASE }}
          >
            <p className="max-w-md text-lg leading-snug text-fg/80 md:text-xl">
              Your partner in digital transformation and intelligent automation. Human ideas, built with{' '}
              <span className="accent-serif text-accent">machine precision.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-pill btn-solid">
                <span>start your project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href="#services" className="btn-pill">
                <span>see services</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hidden md:col-span-4 md:col-start-7 md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
          >
            <ul className="label space-y-1.5">
              <li>01 · ai automation &amp; agents</li>
              <li>02 · web &amp; app engineering</li>
              <li>03 · iot &amp; connected things</li>
              <li>04 · growth &amp; digital marketing</li>
            </ul>
          </motion.div>

          <motion.div
            className="flex justify-end md:col-span-2 md:col-start-11"
            initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1, duration: 1.2, ease: EASE }}
          >
            <ScrollBadge />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
