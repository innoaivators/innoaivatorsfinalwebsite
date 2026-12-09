import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Sparkles, X } from 'lucide-react';

import posterImg from '../assets/internship-poster.jpg';
import { OPEN_INTERNSHIP_EVENT } from '../lib/internship';
import { BrandText, Wordmark } from './ui/Brand';
import { Figure } from './ui/Monitor';

const EASE = [0.7, 0, 0.2, 1] as const;
const SESSION_SEEN_KEY = 'inno-internship-seen';
const PRELOADED_KEY = 'inno-preloaded';

const TRACKS = [
  'AI & Agents',
  'Web Development',
  'App Development',
  'IoT & Hardware',
  'Digital Marketing',
];

const DEGREE_YEARS = [
  'B.E / B.Tech — 2nd Year',
  'B.E / B.Tech — 3rd Year',
  'B.E / B.Tech — Final Year',
  'B.Sc / BCA / MCA',
  'M.E / M.Tech / Other',
];

const COUNTRY_CODES = [
  ['+91', '🇮🇳'],
  ['+1', '🇺🇸'],
  ['+44', '🇬🇧'],
  ['+65', '🇸🇬'],
  ['+971', '🇦🇪'],
  ['+61', '🇦🇺'],
];

const PERKS = [
  'live client ai, web & iot builds',
  '1-on-1 engineer mentorship',
  'verified certificate & ppo path',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  countryCode: '+91',
  phone: '',
  college: '',
  degreeYear: 'B.E / B.Tech — 3rd Year',
  track: 'AI & Agents',
  portfolio: '',
  note: '',
};

export function InternshipPopup() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [pillDismissed, setPillDismissed] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Auto-open once per browser session (after Preloader clears on initial load)
  useEffect(() => {
    if (location.pathname === '/contact') return;
    if (sessionStorage.getItem(SESSION_SEEN_KEY)) return;

    const alreadyPreloaded = Boolean(sessionStorage.getItem(PRELOADED_KEY));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = alreadyPreloaded || reduced ? 2200 : 4400;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_SEEN_KEY, '1');
      setOpen(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  // Listen for explicit open triggers from header / menu / CTA
  useEffect(() => {
    const onOpen = () => {
      sessionStorage.setItem(SESSION_SEEN_KEY, '1');
      setOpen(true);
    };
    window.addEventListener(OPEN_INTERNSHIP_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_INTERNSHIP_EVENT, onOpen);
  }, []);

  // Show a compact floating pill after scrolling past the hero (never overlaps hero CTAs)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowPill(y > 260 || location.pathname !== '/');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Lock body scroll & close on Escape while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sessionStorage.setItem(SESSION_SEEN_KEY, '1');
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => {
    sessionStorage.setItem(SESSION_SEEN_KEY, '1');
    setOpen(false);
  };

  const updateField =
    (key: keyof typeof INITIAL_FORM) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const apiUrl = import.meta.env.PROD
        ? 'https://innoaivators-backend.onrender.com/api/send-email'
        : '/api/send-email';

      const formattedMessage = [
        '[College Internship Lead]',
        `Track: ${form.track}`,
        `College: ${form.college}`,
        `Degree & Year: ${form.degreeYear}`,
        `Portfolio / GitHub: ${form.portfolio || 'Not provided'}`,
        form.note ? `Note: ${form.note}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          countryCode: form.countryCode,
          phone: form.phone,
          subject: 'College Internship',
          interestedArea: form.track,
          college: form.college,
          degreeYear: form.degreeYear,
          portfolio: form.portfolio,
          message: formattedMessage,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm(INITIAL_FORM);
      } else {
        const errorData = await response.json().catch(() => ({}));
        setErrorMessage(errorData.error || errorData.message || 'Could not submit right now.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error. Please try again.');
      setStatus('error');
    }
  };

  const resetAndClose = () => {
    setStatus('idle');
    setErrorMessage('');
    close();
  };

  const canShowFloatingPill = !open && !pillDismissed && showPill && location.pathname !== '/contact';

  return (
    <>
      {/* Subtle floating reopen pill when scrolled past the hero */}
      <AnimatePresence>
        {canShowFloatingPill && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed bottom-4 left-4 z-[45] flex items-center gap-1 rounded-full border-2 border-ink bg-paper p-1 shadow-[4px_4px_0_0_#0D0D0D] md:bottom-7 md:left-8"
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              data-cursor="apply"
              className="group flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-signal"
            >
              <span className="h-2 w-2 animate-blink rounded-full bg-signal group-hover:bg-white" />
              <span className="font-mono uppercase tracking-[0.14em]">college internships</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => setPillDismissed(true)}
              aria-label="Hide internship badge"
              className="flex h-7 w-7 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-ink/10 hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Internship Lead Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="internship-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/75 p-3 sm:p-5 md:p-8"
          >
            <motion.div
              key="internship-card"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92svh] w-full max-w-[960px] overflow-y-auto rounded-[24px] border-[5px] border-ink bg-paper text-ink shadow-[12px_12px_0_0_#0D0D0D] md:grid-cols-12 md:overflow-hidden md:rounded-[28px] md:border-[6px]"
            >
              {/* Left Panel: Editorial Artwork + Studio Cohort Pass */}
              <div className="theme-dark relative flex flex-col justify-between overflow-hidden p-5 md:col-span-5 md:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="label flex items-center gap-2 text-fg">
                    <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                    student cohort
                  </span>
                  <span className="rounded-full border border-fg/20 bg-fg/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/80">
                    6–12 weeks
                  </span>
                </div>

                {/* Bespoke Swiss-Modernist Artwork */}
                <div className="group relative my-4 flex justify-center">
                  <div className="relative aspect-[3/4] max-h-[240px] w-auto overflow-hidden rounded-2xl border-2 border-fg/20 bg-paper p-1 shadow-[6px_6px_0_0_#E02424] transition-transform duration-500 sm:max-h-[270px] md:max-h-[300px] md:-rotate-1 md:group-hover:rotate-0">
                    <img
                      src={posterImg}
                      alt="College students building AI and web products at InnoAivators studio"
                      decoding="async"
                      className="h-full w-full rounded-xl object-contain"
                    />
                    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                      <Sparkles className="h-2.5 w-2.5 text-signal" />
                      madurai · remote
                    </span>
                  </div>
                </div>

                <div>
                  <h2 id="internship-modal-title" className="display text-3xl leading-[0.88] text-fg md:text-[2.15rem]">
                    <BrandText text="build real" />{' '}
                    <span className="accent-serif text-accent">products,</span>
                    <br />
                    not slides.
                  </h2>

                  {/* Perforated pass divider */}
                  <div className="my-4 border-t border-dashed border-fg/20" aria-hidden />

                  <ul className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg/80">
                    {PERKS.map((perk, idx) => (
                      <li key={perk} className="flex items-center gap-2">
                        <span className="text-accent">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="text-fg/30">·</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Panel: Interactive Lead Form Screen */}
              <div className="relative flex flex-col bg-white p-5 text-ink sm:p-7 md:col-span-7 md:max-h-[92svh] md:overflow-y-auto md:p-8">
                {/* Screen Chrome Header */}
                <div className="mb-5 flex items-center gap-2 border-b border-ink/10 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" aria-hidden />
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                    internship-pass.sh
                  </span>
                  <button
                    type="button"
                    onClick={close}
                    data-cursor="close"
                    aria-label="Close internship popup"
                    className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-signal hover:bg-signal hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="my-auto flex flex-col items-start py-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-signal text-white">
                        <Check className="h-8 w-8" strokeWidth={3} />
                      </span>
                      <Figure className="h-16 w-auto" />
                    </div>
                    <h3 className="display mt-6 text-5xl text-ink md:text-6xl">
                      seat <span className="accent-serif text-signal">requested!</span>
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
                      Thanks for applying to the <Wordmark className="text-base text-ink" /> college internship cohort.
                      Our engineering mentors will reach out via WhatsApp or email with next steps.
                    </p>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="btn-pill btn-solid mt-8"
                    >
                      <span>back to site</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
                        (for college students) — open applications
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">
                        Pick your track &amp; apply in 30s.
                      </h3>
                    </div>

                    {/* Track Pills */}
                    <fieldset>
                      <legend className="field-label mb-2">preferred track</legend>
                      <div className="flex flex-wrap gap-1.5">
                        {TRACKS.map((track) => {
                          const active = form.track === track;
                          return (
                            <label
                              key={track}
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? 'border-signal bg-signal text-white'
                                  : 'border-ink/20 text-ink/80 hover:border-ink hover:text-ink'
                              }`}
                            >
                              <input
                                type="radio"
                                name="internshipTrack"
                                value={track}
                                checked={active}
                                onChange={updateField('track')}
                                className="sr-only"
                              />
                              {track.toLowerCase()}
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Core Student Details */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="field-label">full name</span>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={updateField('name')}
                          placeholder="Aarav Kumar"
                          className="field !py-2 !text-base"
                        />
                      </label>
                      <label className="block">
                        <span className="field-label">email address</span>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={updateField('email')}
                          placeholder="aarav@college.edu"
                          className="field !py-2 !text-base"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="block">
                        <span className="field-label">whatsapp / phone</span>
                        <div className="flex gap-2">
                          <div className="relative w-24 shrink-0">
                            <select
                              aria-label="Country code"
                              value={form.countryCode}
                              onChange={updateField('countryCode')}
                              className="field appearance-none !py-2 pr-5 !text-base"
                            >
                              {COUNTRY_CODES.map(([code, flag]) => (
                                <option key={code} value={code}>
                                  {flag} {code}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                          </div>
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={updateField('phone')}
                            placeholder="98765 43210"
                            className="field !py-2 !text-base"
                          />
                        </div>
                      </div>

                      <label className="block">
                        <span className="field-label">college / university</span>
                        <input
                          type="text"
                          required
                          value={form.college}
                          onChange={updateField('college')}
                          placeholder="Thiagarajar / Anna Univ..."
                          className="field !py-2 !text-base"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="field-label">degree &amp; year</span>
                        <div className="relative">
                          <select
                            required
                            value={form.degreeYear}
                            onChange={updateField('degreeYear')}
                            className="field appearance-none !py-2 pr-6 !text-base"
                          >
                            {DEGREE_YEARS.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                        </div>
                      </label>

                      <label className="block">
                        <span className="field-label">github / portfolio (optional)</span>
                        <input
                          type="text"
                          value={form.portfolio}
                          onChange={updateField('portfolio')}
                          placeholder="github.com/username"
                          className="field !py-2 !text-base"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="field-label">what do you want to build with us? (optional)</span>
                      <input
                        type="text"
                        value={form.note}
                        onChange={updateField('note')}
                        placeholder="AI agents, full-stack web apps, smart IoT..."
                        className="field !py-2 !text-base"
                      />
                    </label>

                    {status === 'error' && (
                      <p className="rounded-xl border border-signal/30 bg-signal/10 px-4 py-2.5 text-sm text-signal">
                        {errorMessage}
                      </p>
                    )}

                    <div className="mt-auto pt-2">
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        data-cursor="apply"
                        className="group flex w-full items-center justify-between rounded-full bg-signal px-6 py-4 text-base font-medium text-white transition-colors hover:bg-ink disabled:opacity-60"
                      >
                        <span>{status === 'loading' ? 'submitting application…' : 'apply for internship'}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
