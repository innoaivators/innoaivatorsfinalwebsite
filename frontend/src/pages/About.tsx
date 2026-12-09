import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, RocketIcon, TargetIcon, TrophyIcon, UsersIcon } from 'lucide-react';

import { SEO } from '../components/SEO';
import { FadeUp, LineReveal, SectionLabel } from '../components/ui/Reveal';
import { BrandText, LogoMark } from '../components/ui/Brand';
import { Marquee } from '../components/ui/Marquee';

import abdur from '../team/abdur.jpg';
import afsal from '../team/afsal.jpg';
import allen from '../team/allen.jpg';
import mafaz from '../team/mafaz.jpg';
import safiq from '../team/safiq.jpg';
import vigneshwaran from '../team/vigneshwaran.png';

const EASE = [0.7, 0, 0.2, 1] as const;

const VALUES = [
  { icon: TargetIcon, title: 'Mission-Driven', description: "We're committed to delivering innovative solutions that drive real business impact." },
  { icon: UsersIcon, title: 'Client-Focused', description: 'Your success is our success. We partner closely with you every step of the way.' },
  { icon: TrophyIcon, title: 'Excellence', description: 'We maintain the highest standards in everything we do, from code to customer service.' },
  { icon: RocketIcon, title: 'Innovation', description: 'We stay ahead of the curve, constantly exploring new technologies and methodologies.' },
];

const JOURNEY = [
  {
    year: '2020',
    title: 'the spark',
    text: 'Innoaivators emerged from a simple vision: to bridge the gap between cutting-edge technology and real-world business needs. What started as a small team of developers has grown into a full-service digital innovation agency.',
  },
  {
    year: '2021',
    title: 'the reach',
    text: 'We serve clients across industries, from startups to enterprises, helping them leverage the power of web development, mobile apps, IoT, AI, and digital marketing to achieve their goals.',
  },
  {
    year: '2022',
    title: 'the team',
    text: 'Our diverse team brings together expertise in software engineering, design, data science, and business strategy to deliver holistic solutions that drive measurable results.',
  },
  {
    year: 'now',
    title: 'the next chapter',
    text: 'AI agents, automation and connected products — building the intelligent systems that the next generation of businesses will run on.',
  },
];

const TEAM = [
  { name: 'Abdur', role: 'Founder · Gen AI Specialist · IoT Developer', image: abdur },
  { name: 'Afsal', role: 'Co-founder · CEO', image: afsal },
  { name: 'Allen', role: 'Co-founder · MD', image: allen },
  { name: 'Mafaz', role: 'Co-founder · AI Specialist & Prompt Engineer', image: mafaz },
  { name: 'Safiq', role: 'Co-founder · Creative Designer & Developer', image: safiq },
  { name: 'Vigneshwaran', role: 'Co-founder · Senior Developer', image: vigneshwaran },
];

export function About() {
  return (
    <div>
      <SEO
        title="About Us"
        description="Meet the visionaries behind InnoAivators. We are a team of mission-driven engineers and designers dedicated to transforming businesses through state-of-the-art AI and digital engineering."
        canonical="https://innoaivators.com/about"
      />

      {/* ---------------- Hero ---------------- */}
      <section className="px-5 pb-20 pt-32 md:px-10 md:pt-40">
        <motion.div
          className="mb-10 flex items-center justify-between border-b border-fg/15 pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="label text-fg">(about) — who we are</span>
          <span className="label">madurai · india</span>
        </motion.div>

        <LineReveal
          as="h1"
          immediate
          delay={0.15}
          className="display text-[17vw] md:text-[12vw]"
          lines={[
            'we are',
            <span key="b" className="block md:pl-[14vw]">
              <BrandText text="innoaivators" />
              <span className="text-accent">.</span>
            </span>,
          ]}
        />

        <motion.div
          className="mt-12 grid gap-8 md:grid-cols-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
        >
          <p className="text-2xl font-medium leading-tight tracking-[-0.02em] md:col-span-7 md:text-4xl">
            A team of passionate innovators dedicated to transforming businesses through{' '}
            <span className="accent-serif text-accent">cutting-edge technology</span> and creative solutions.
          </p>
          <div className="flex items-end md:col-span-4 md:col-start-9">
            <Link to="/contact" className="btn-pill btn-solid">
              <span>work with us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ---------------- The mark ---------------- */}
      <TheMark />

      {/* ---------------- Values ---------------- */}
      <section className="px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="02">what we value</SectionLabel>
          </div>
          <LineReveal
            className="display text-6xl md:text-8xl lg:col-span-8"
            lines={['four things', <span key="b" className="accent-serif text-accent">we never trade.</span>]}
          />
        </div>

        <ul className="border-t border-fg/15">
          {VALUES.map((v, i) => (
            <li key={v.title} className="group relative overflow-hidden border-b border-fg/15">
              <span className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100" />
              <FadeUp delay={i * 0.06} className="relative grid grid-cols-12 items-center gap-4 py-8 md:py-10">
                <span className="label col-span-2 transition-colors group-hover:text-white/80 md:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="display col-span-10 text-5xl transition-colors group-hover:text-white md:col-span-5 md:text-7xl">
                  {v.title.toLowerCase()}
                </h3>
                <p className="col-span-12 max-w-md text-muted transition-colors group-hover:text-white/90 md:col-span-5">
                  {v.description}
                </p>
                <span className="col-span-1 hidden justify-self-end md:block">
                  <v.icon className="h-7 w-7 transition-colors group-hover:text-white" />
                </span>
              </FadeUp>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- Journey ---------------- */}
      <section className="theme-dark px-5 py-28 md:px-10 md:py-36">
        <div className="mb-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="03">our journey</SectionLabel>
          </div>
          <LineReveal
            className="display text-6xl md:text-8xl lg:col-span-8"
            lines={['from a spark', <span key="b" className="accent-serif text-accent">to a studio.</span>]}
          />
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j, i) => (
            <FadeUp key={j.year} delay={i * 0.1} className="h-full">
              <div className="group flex h-full flex-col bg-bg p-7 md:p-8">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${i === JOURNEY.length - 1 ? 'animate-blink bg-accent' : 'bg-accent'}`} />
                  <span className="h-px flex-1 bg-fg/15" />
                </div>
                <p className="display mt-10 text-7xl text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_rgb(var(--fg)/0.6)] group-hover:text-accent group-hover:[-webkit-text-stroke:0]">
                  {j.year}
                </p>
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">{j.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{j.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ---------------- Team ---------------- */}
      <section className="px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="04">the humans</SectionLabel>
            <LineReveal
              className="display mt-6 text-6xl md:text-8xl"
              lines={['the people', <span key="b" className="accent-serif text-accent">at the machine.</span>]}
            />
          </div>
          <p className="max-w-sm text-muted">
            Engineers, designers and strategists — the red figure in our logo, many times over.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {TEAM.map((m, i) => (
            <FadeUp key={m.name} delay={(i % 3) * 0.08}>
              <figure className="group" data-cursor="hello">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-fg/5">
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-bg/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-signal transition-transform duration-500 group-hover:scale-[2.5]" />
                </div>
                <figcaption className="mt-4">
                  <p className="text-2xl font-medium lowercase tracking-[-0.03em] md:text-3xl">{m.name}</p>
                  <p className="label mt-1">{m.role}</p>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ---------------- Join ---------------- */}
      <section className="theme-red relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
        <SectionLabel index="05">careers</SectionLabel>
        <LineReveal
          className="display mt-8 text-[14vw] md:text-[9vw]"
          lines={['join our', <span key="b" className="accent-serif text-ink">journey.</span>]}
        />
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg text-lg text-white/90">
            We&apos;re always looking for talented individuals who share our passion for innovation and excellence.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 self-start rounded-full bg-white px-8 py-5 text-lg font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          >
            get in touch
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/** The logo, dissected: the human "i" at the machine "VA". */
function TheMark() {
  return (
    <section className="border-y border-fg/15 px-5 py-28 md:px-10 md:py-36">
      <SectionLabel index="01">the mark, explained</SectionLabel>

      <div className="mt-12 grid items-center gap-16 lg:grid-cols-12">
        <FadeUp className="relative mx-auto w-full max-w-[560px] lg:col-span-6">
          <div className="relative rounded-3xl border border-fg/15 bg-white px-10 py-16 md:px-14 md:py-20">
            {/* source file is 176×139 — keep it near native size so it stays crisp */}
            <LogoMark className="mx-auto w-full max-w-[300px]" />
            {/* callouts */}
            <Callout className="left-[8%] top-[2%]" label="01 · the human" />
            <Callout className="right-[6%] top-[8%]" label="02 · the machine" />
            <Callout className="bottom-[4%] right-[18%]" label="03 · iva — from innoaivators" />
          </div>
        </FadeUp>

        <div className="space-y-10 lg:col-span-6">
          <LineReveal
            className="display text-5xl md:text-7xl"
            lines={['a human,', <span key="b" className="accent-serif text-accent">at the machine.</span>]}
          />
          <ol className="space-y-6 border-t border-fg/15 pt-8">
            <MarkPoint n="01" title="the red figure is the “i”">
              It stands for people — the founders, the engineers, and you. Every product starts with a human idea, so the
              human gets the colour.
            </MarkPoint>
            <MarkPoint n="02" title="the black screen is the machine">
              AI, code and connected devices. Powerful, precise, and always in service of the person in front of it.
            </MarkPoint>
            <MarkPoint n="03" title="together, they build">
              Leaning in, hands on the keys. That&apos;s how we work: human ideas, built with machine precision.
            </MarkPoint>
          </ol>
        </div>
      </div>

      <div className="mt-24 -mx-5 md:-mx-10">
        <Marquee duration={30} className="border-y border-fg/15 py-5">
          {['human ideas', 'machine precision', 'innovate', 'create', 'elevate'].map((w, i) => (
            <span key={w} className="flex items-center">
              <span className={`mx-6 whitespace-nowrap text-4xl md:text-6xl ${i % 2 ? 'accent-serif text-accent' : 'display'}`}>{w}</span>
              <span className="h-3 w-3 rounded-full bg-fg" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Callout({ className, label }: { className: string; label: string }) {
  return (
    <span className={`absolute flex items-center gap-2 ${className}`}>
      <span className="h-2 w-2 rounded-full bg-signal ring-4 ring-signal/20" />
      <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">{label}</span>
    </span>
  );
}

function MarkPoint({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-12 gap-4">
      <span className="label col-span-2 pt-1.5">{n}</span>
      <div className="col-span-10">
        <h3 className="text-2xl font-medium tracking-[-0.03em]">{title}</h3>
        <p className="mt-2 text-muted">{children}</p>
      </div>
    </li>
  );
}
