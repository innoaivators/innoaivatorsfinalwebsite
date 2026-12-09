import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';

import { CONTACT_INFO, NAV_LINKS, SERVICE_LINKS, SOCIAL_LINKS } from '../config/constants';
import { LiveClock } from './ui/LiveClock';
import { LineReveal } from './ui/Reveal';
import { BrandText, LogoMark } from './ui/Brand';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const company = [...NAV_LINKS, { name: 'Contact', path: '/contact' }];

  return (
    <footer className="theme-dark relative z-10 overflow-hidden">
      {/* Sign-off CTA */}
      <div className="mx-auto px-5 pb-16 pt-24 md:px-10 md:pt-36">
        <div className="mb-8 flex items-center justify-between">
          <p className="label">(∞) — next chapter</p>
          <span className="label hidden md:block">human ideas · machine precision</span>
        </div>
        <LineReveal
          lines={[
            <>let&apos;s build</>,
            <>
              <span className="accent-serif text-accent">what&apos;s</span> next.
            </>,
          ]}
          className="display text-[15vw] md:text-[11vw]"
        />

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <button
            onClick={copyEmail}
            data-cursor={copied ? 'copied' : 'copy'}
            className="group flex items-center gap-4 text-left text-2xl font-medium tracking-tight md:text-4xl"
          >
            <span className="link-draw break-all">{CONTACT_INFO.email}</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-fg/20 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </span>
          </button>
          <Link to="/contact" className="btn-pill btn-solid self-start md:self-auto">
            <span>start a project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto grid gap-10 border-t border-fg/10 px-5 py-12 text-sm sm:grid-cols-2 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <LogoMark tile className="mb-6 h-16 w-20" />
          <p className="max-w-xs text-muted">
            An AI &amp; digital product studio. We discover, design, build and accelerate — from Madurai, for everywhere.
          </p>
          <p className="label mt-6 text-fg/60">{CONTACT_INFO.coords}</p>
        </div>

        <FooterCol title="index" className="lg:col-span-2">
          {company.map((l) => (
            <Link key={l.path} to={l.path} className="link-draw">
              {l.name}
            </Link>
          ))}
        </FooterCol>

        <FooterCol title="services" className="lg:col-span-3">
          {SERVICE_LINKS.map((l) => (
            <Link key={l.path} to={l.path} className="link-draw">
              {l.name}
            </Link>
          ))}
        </FooterCol>

        <FooterCol title="contact" className="lg:col-span-3">
          <span className="text-muted">{CONTACT_INFO.address}</span>
          {CONTACT_INFO.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="link-draw">
              {p}
            </a>
          ))}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="link-draw">
                {s.name} ↗
              </a>
            ))}
          </div>
        </FooterCol>
      </div>

      {/* Giant wordmark — the i's carry the red figure */}
      <div className="pointer-events-none select-none px-3 md:px-6" aria-hidden>
        <p className="display whitespace-nowrap text-center text-[17.5vw] leading-[0.8] text-fg/[0.08]">
          <BrandText text="innoaivators" />
        </p>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex flex-col gap-4 px-5 py-6 text-xs md:flex-row md:items-center md:justify-between md:px-10">
        <span className="label">© {new Date().getFullYear()} innoaivators — designed &amp; built in house</span>
        <span className="label">
          madurai · <LiveClock className="text-fg" />
        </span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="label group flex items-center gap-2 text-fg hover:text-accent"
        >
          back to top
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1" />
        </button>
      </div>
    </footer>
  );
}

function FooterCol({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <p className="label mb-4">{title}</p>
      <div className="flex flex-col items-start gap-2">{children}</div>
    </div>
  );
}
