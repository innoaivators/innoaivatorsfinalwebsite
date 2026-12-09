import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FadeUp, LineReveal, SectionLabel } from '../ui/Reveal';

const PRINCIPLES = [
  { title: 'Senior hands only', body: 'Expert team with 10+ years of combined experience on every project.' },
  { title: 'Cutting-edge stack', body: 'Modern frameworks, AI tooling and cloud infrastructure chosen for the job.' },
  { title: 'Agile, not chaotic', body: 'Short sprints, weekly demos and a backlog you can always see.' },
  { title: 'Always on', body: '24/7 support and maintenance after launch — we stay with what we ship.' },
  { title: 'Radically transparent', body: 'One channel, clear owners, honest timelines. You always know where things stand.' },
  { title: 'On time, on budget', body: 'Fixed scopes, clear milestones and delivery you can plan around.' },
];

export function WhyChooseUsSection() {
  return (
    <section className="px-5 py-28 md:px-10 md:py-36">
      <div className="grid gap-16 lg:grid-cols-12">
        {/* Sticky intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="04">why innoaivators</SectionLabel>
            <LineReveal
              className="display mt-8 text-6xl md:text-7xl"
              lines={[
                'one team,',
                <>
                  <span className="accent-serif text-accent">idea</span> to
                </>,
                'launch.',
              ]}
            />
            <p className="mt-6 max-w-sm text-muted">
              We combine technical expertise with creative innovation to deliver results that exceed expectations —
              strategy, design, engineering and growth under one roof.
            </p>

            {/* CTA card */}
            <FadeUp className="mt-10">
              <Link
                to="/contact"
                data-cursor="let's go"
                className="group block max-w-sm rounded-2xl bg-accent p-6 text-on-accent transition-transform duration-500 hover:-rotate-1"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">ready to innovate?</span>
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
                </div>
                <p className="display mt-10 text-4xl">
                  let&apos;s talk about <span className="accent-serif">your</span> idea.
                </p>
              </Link>
            </FadeUp>
          </div>
        </div>

        {/* Numbered principles */}
        <ol className="lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="group border-t border-fg/10 last:border-b">
              <FadeUp delay={i * 0.04} className="grid grid-cols-12 gap-4 py-8">
                <span className="label col-span-2 pt-2">{String(i + 1).padStart(2, '0')}</span>
                <div className="col-span-10">
                  <h3 className="text-3xl font-medium tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent md:text-4xl">
                    {p.title.toLowerCase()}
                  </h3>
                  <p className="mt-2 max-w-md text-muted">{p.body}</p>
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
