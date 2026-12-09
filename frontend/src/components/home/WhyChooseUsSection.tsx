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

<<<<<<< HEAD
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
=======
    return (
        <div ref={whyChooseUsRef} className="relative z-0">
            <motion.section
                style={{
                    scale: whyChooseUsScale,
                    opacity: whyChooseUsOpacity,
                    willChange: 'transform, opacity',
                    transform: 'translateZ(0)',
                }}
                className="bg-black py-20 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-secondary-silver mb-6">
                                Why Choose Innoaivators?
                            </h2>
                            <p className="text-xl text-gray-200 mb-8">
                                We combine technical expertise with creative innovation to
                                deliver exceptional results that exceed expectations.
                            </p>
                            <motion.div
                                className="space-y-4"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ staggerChildren: 0.1 }}
                            >
                                {[
                                    'Expert team with 10+ years of experience',
                                    'Cutting-edge technology stack',
                                    'Agile development methodology',
                                    '24/7 support and maintenance',
                                    'Transparent communication',
                                    'On-time, on-budget delivery',
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex items-center space-x-3"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <CheckCircleIcon className="w-6 h-6 text-secondary-silver flex-shrink-0" />
                                        <span className="text-white">{item}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="rounded-3xl p-8 text-primary-black bg-gray-800">
                                <h3 className="text-2xl font-bold mb-4 text-white">Ready to innovate?</h3>
                                <p className="mb-6 text-gray-300">
                                    Let's discuss how we can help transform your business with
                                    technology.
                                </p>
                                <a href="/contact" className="inline-flex items-center bg-primary-black text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all group">
                                    <span>Get in Touch</span>
                                    <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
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
