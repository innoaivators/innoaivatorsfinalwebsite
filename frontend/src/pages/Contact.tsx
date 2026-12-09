import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { SEO } from '../components/SEO';
import { LineReveal } from '../components/ui/Reveal';
import { LiveClock } from '../components/ui/LiveClock';
import { Figure, Monitor } from '../components/ui/Monitor';
import { CONTACT_INFO } from '../config/constants';

const EASE = [0.7, 0, 0.2, 1] as const;

const SUBJECTS = ['General Inquiry', 'Start a Project', 'Partnership', 'Careers'];

const COUNTRY_CODES = [
  ['+91', '🇮🇳'], ['+1', '🇺🇸'], ['+44', '🇬🇧'], ['+61', '🇦🇺'], ['+81', '🇯🇵'], ['+86', '🇨🇳'],
  ['+33', '🇫🇷'], ['+49', '🇩🇪'], ['+7', '🇷🇺'], ['+55', '🇧🇷'], ['+27', '🇿🇦'], ['+82', '🇰🇷'],
  ['+65', '🇸🇬'], ['+971', '🇦🇪'], ['+966', '🇸🇦'], ['+60', '🇲🇾'], ['+62', '🇮🇩'], ['+63', '🇵🇭'],
  ['+66', '🇹🇭'], ['+84', '🇻🇳'], ['+92', '🇵🇰'], ['+880', '🇧🇩'], ['+94', '🇱🇰'], ['+977', '🇳🇵'],
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    subject: 'General Inquiry',
    areaOfInterest: '',
    companyName: '',
    role: '',
    yearStarted: '',
    interestedArea: '',
    yearsOfExperience: '',
    previousCompany: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Use the Render backend URL in production, local proxy in development
      const apiUrl = import.meta.env.PROD
        ? 'https://innoaivators-backend.onrender.com/api/send-email'
        : '/api/send-email';

      console.log('Attempting to send email to:', apiUrl);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        // Transition to success state immediately since backend responded 200
        setStatus('success');

        // Optional: log success data in background
        response.json().then(data => console.log('Email delivery initiated:', data)).catch(() => undefined);

        setFormState({
          name: '',
          email: '',
          countryCode: '+91',
          phone: '',
          subject: 'General Inquiry',
          areaOfInterest: '',
          companyName: '',
          role: '',
          yearStarted: '',
          interestedArea: '',
          yearsOfExperience: '',
          previousCompany: '',
          message: ''
        });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        const errorData = await response.json();
        console.error('Backend error:', JSON.stringify(errorData, null, 2));
        setErrorMessage(errorData.error || errorData.message || 'Failed to send');
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrorMessage('Network Error. Please try again.');
      setStatus('error');
    }
  };

<<<<<<< HEAD
  const set = (key: keyof typeof formState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFormState({ ...formState, [key]: e.target.value });

  const contactRows = [
    { label: 'write', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { label: 'call', value: CONTACT_INFO.phones[0], href: `tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}` },
    { label: 'call', value: CONTACT_INFO.phones[1], href: `tel:${CONTACT_INFO.phones[1].replace(/\s/g, '')}` },
=======
  const contactInfo = [
    {
      icon: MailIcon,
      title: 'Email Us',
      value: 'business@innoaivators.com',
      link: 'mailto:business@innoaivators.com',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10'
    },
    {
      icon: PhoneIcon,
      title: 'Call Us',
      value: '+91 90877 86231 / +91 95664 65970',
      link: 'tel:+919087786231',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10'
    },
    {
      icon: MapPinIcon,
      title: 'Visit Us',
      value: 'Near Thanku Bakery, Thiruparankundram Rd, pallivasal complex, Madurai, Tamil Nadu 625011',
      link: '#',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10'
    }
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
  ];

  return (
    <div>
      <SEO
        title="Contact Us"
        description="Connect with the engineering team at InnoAivators. Let's discuss your next breakthrough in AI, web, or mobile technology. Our 24/7 global support is here to help."
        canonical="https://innoaivators.com/contact"
      />

      {/* ---------------- Hero ---------------- */}
      <section className="px-5 pb-12 pt-32 md:px-10 md:pt-40">
        <motion.div
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-fg/15 pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="label text-fg">(contact) — say hello</span>
          <span className="label flex items-center gap-2 text-fg">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" /> 24/7 global support
          </span>
        </motion.div>
        <LineReveal
          as="h1"
          immediate
          delay={0.15}
          className="display text-[16vw] md:text-[11vw]"
          lines={[
            "let's build",
            <span key="b" className="block md:pl-[10vw]">
              the <span className="accent-serif text-accent">impossible.</span>
            </span>,
          ]}
        />
      </section>

      {/* ---------------- Info + Form ---------------- */}
      <section className="px-5 pb-28 md:px-10 md:pb-36">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Info */}
          <motion.aside
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
          >
            <div className="lg:sticky lg:top-28">
              <p className="max-w-md text-xl leading-snug text-fg/80">
                Whether you have a groundbreaking idea or need to modernize your legacy infrastructure, our engineers are
                ready to deploy.
              </p>

              <ul className="mt-10 border-t border-fg/15">
                {contactRows.map((r) => (
                  <li key={r.value} className="border-b border-fg/15">
                    <a href={r.href} className="group flex items-center justify-between gap-4 py-5">
                      <span>
                        <span className="label block">{r.label}</span>
                        <span className="mt-1 block break-all text-2xl font-medium tracking-[-0.03em] transition-colors group-hover:text-accent md:text-3xl">
                          {r.value}
                        </span>
                      </span>
                      <ArrowRight className="h-6 w-6 shrink-0 -rotate-45 transition-transform duration-500 group-hover:rotate-0 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
                <li className="border-b border-fg/15 py-5">
                  <span className="label block">visit</span>
                  <span className="mt-1 block text-lg leading-snug">{CONTACT_INFO.address}</span>
                  <span className="label mt-2 block">{CONTACT_INFO.coords}</span>
                </li>
              </ul>

              <div className="mt-8 flex items-center gap-4 rounded-2xl bg-fg/5 p-5">
                <Figure className="h-14 w-auto shrink-0" />
                <p className="text-sm text-muted">
                  It&apos;s <LiveClock className="font-medium text-fg" /> in Madurai. Someone from the team will pick up your
                  message.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* Form — on the logo's screen */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: EASE }}
          >
            <div className="rounded-[28px] border-[6px] border-ink bg-white p-6 text-ink shadow-[14px_14px_0_0_#0D0D0D] md:border-[8px] md:p-10">
              <div className="mb-8 flex items-center gap-2" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-signal" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">new-message.txt</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Subject pills */}
                <fieldset>
                  <legend className="field-label mb-3">i&apos;m reaching out about</legend>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECTS.map((s) => {
                      const active = formState.subject === s;
                      return (
                        <label
                          key={s}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                            active ? 'border-signal bg-signal text-white' : 'border-fg/20 hover:border-fg'
                          }`}
                        >
                          <input
                            type="radio"
                            name="subject"
                            value={s}
                            checked={active}
                            onChange={set('subject')}
                            className="sr-only"
                          />
                          {s.toLowerCase()}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-8 md:grid-cols-2">
                  <Field label="your name">
                    <input type="text" name="name" value={formState.name} onChange={set('name')} className="field" placeholder="John Doe" required />
                  </Field>
                  <Field label="email">
                    <input type="email" name="email" value={formState.email} onChange={set('email')} className="field" placeholder="john@example.com" required />
                  </Field>
                </div>

                <AnimatePresence initial={false}>
                  {formState.subject === 'Start a Project' && (
                    <Reveal key="project">
                      <Field label="area of interest">
                        <Select name="areaOfInterest" value={formState.areaOfInterest} onChange={set('areaOfInterest')} required>
                          <option value="">Select a service...</option>
                          <option value="Web Development">Web Development</option>
                          <option value="App Development">App Development</option>
                          <option value="IoT Development">IoT Development</option>
                          <option value="AI Automations">AI Automations</option>
                          <option value="Digital Marketing">Digital Marketing</option>
                        </Select>
                      </Field>
                    </Reveal>
                  )}

                  {formState.subject === 'Partnership' && (
                    <Reveal key="partner">
                      <div className="grid gap-8 md:grid-cols-2">
                        <Field label="company name">
                          <input type="text" name="companyName" value={formState.companyName} onChange={set('companyName')} className="field" placeholder="Your Company Name" required />
                        </Field>
                        <Field label="your role in company">
                          <input type="text" name="role" value={formState.role} onChange={set('role')} className="field" placeholder="e.g., CEO, Founder" required />
                        </Field>
                        <Field label="year company started">
                          <input
                            type="number"
                            name="yearStarted"
                            value={formState.yearStarted}
                            onChange={set('yearStarted')}
                            className="field"
                            placeholder="e.g., 2020"
                            min="1900"
                            max={new Date().getFullYear()}
                            required
                          />
                        </Field>
                      </div>
                    </Reveal>
                  )}

                  {formState.subject === 'Careers' && (
                    <Reveal key="careers">
                      <div className="grid gap-8 md:grid-cols-2">
                        <Field label="area of work looking for">
                          <Select name="interestedArea" value={formState.interestedArea} onChange={set('interestedArea')} required>
                            <option value="">Select area of work...</option>
                            <option value="Web Development">Web Development</option>
                            <option value="App Development">App Development</option>
                            <option value="IoT Development">IoT Development</option>
                            <option value="AI/ML Engineering">AI/ML Engineering</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="Project Management">Project Management</option>
                            <option value="Business Development">Business Development</option>
                            <option value="Other">Other</option>
                          </Select>
                        </Field>
                        <Field label="years of experience">
                          <Select name="yearsOfExperience" value={formState.yearsOfExperience} onChange={set('yearsOfExperience')} required>
                            <option value="">Select experience...</option>
                            <option value="6 months">6 months</option>
                            <option value="0-1 year">0-1 year</option>
                            <option value="1-2 years">1-2 years</option>
                            <option value="2-3 years">2-3 years</option>
                            <option value="Above 3 years">Above 3 years</option>
                          </Select>
                        </Field>
                        {(formState.yearsOfExperience === '1-2 years' ||
                          formState.yearsOfExperience === '2-3 years' ||
                          formState.yearsOfExperience === 'Above 3 years') && (
                          <Field label="your previous company">
                            <input type="text" name="previousCompany" value={formState.previousCompany} onChange={set('previousCompany')} className="field" placeholder="Your most recent company" required />
                          </Field>
                        )}
                      </div>
                    </Reveal>
                  )}
                </AnimatePresence>

                <Field label="phone number">
                  <div className="flex gap-4">
                    <div className="relative w-28 shrink-0">
                      <select name="countryCode" value={formState.countryCode} onChange={set('countryCode')} className="field appearance-none pr-6">
                        {COUNTRY_CODES.map(([code, flag]) => (
                          <option key={code} value={code}>
                            {flag} {code}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    </div>
                    <input type="tel" name="phone" value={formState.phone} onChange={set('phone')} className="field" placeholder="98765 43210" required />
                  </div>
                </Field>

                <Field label="message">
                  <textarea rows={4} name="message" value={formState.message} onChange={set('message')} className="field resize-none" placeholder="Tell us about your project..." />
                </Field>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  data-cursor="send"
                  className={`group flex w-full items-center justify-between rounded-full px-7 py-5 text-lg font-medium text-white transition-colors ${
                    status === 'success' ? 'bg-ink' : status === 'error' ? 'bg-ink' : 'bg-signal hover:bg-ink'
                  }`}
                >
                  {status === 'loading' ? (
                    <span className="animate-pulse">sending…</span>
                  ) : status === 'success' ? (
                    <span className="flex items-center gap-2">
                      <Check className="h-5 w-5" strokeWidth={3} /> message sent!
                    </span>
                  ) : status === 'error' ? (
                    <span className="text-left text-sm">{errorMessage || 'Failed to send. Try again.'}</span>
                  ) : (
                    <span>send message</span>
                  )}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </button>
              </form>
            </div>
            {/* keyboard under the screen, like the logo */}
            <div className="mx-auto mt-4 w-[70%] -skew-x-[30deg] space-y-1.5" aria-hidden>
              {[0, 1].map((r) => (
                <div key={r} className="flex gap-1.5" style={{ paddingLeft: `${r * 6}%` }}>
                  {Array.from({ length: 12 - r }).map((_, k) => (
                    <span key={k} className="h-2 flex-1 rounded-sm bg-ink" />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Overlays ---------------- */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="theme-light fixed inset-0 z-[120] flex items-center justify-center p-6"
          >
            <div className="w-full max-w-sm text-center">
              <Monitor withFigure tilt={-4} className="ml-[18%] w-[70%]">
                <div className="flex h-full items-center justify-center bg-white">
                  <span className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-3 w-3 rounded-full bg-signal"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </span>
                </div>
              </Monitor>
              <h3 className="display mt-12 text-5xl">sending…</h3>
              <p className="mt-3 text-muted">our human is at the machine.</p>
            </div>
          </motion.div>
        )}

        {status === 'success' && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="theme-red fixed inset-0 z-[120] flex items-center justify-center p-6"
          >
            <div className="max-w-xl text-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-signal"
              >
                <Check className="h-12 w-12" strokeWidth={3} />
              </motion.span>
              <h3 className="display mt-10 text-6xl md:text-8xl">
                message <span className="accent-serif text-ink">sent!</span>
              </h3>
              <p className="mt-6 text-lg text-white/90">
                Thank you for reaching out. We have received your message and will get back to you shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-10 rounded-full bg-white px-8 py-4 font-medium text-ink transition-colors hover:bg-ink hover:text-white"
              >
                close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <span className="field-label">{label}</span>
      {children}
    </div>
  );
}

function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className="field appearance-none pr-8">
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  );
}
