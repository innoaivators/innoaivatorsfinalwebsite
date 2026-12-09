<<<<<<< HEAD
import { useState, type ReactNode } from 'react';
=======
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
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

<<<<<<< HEAD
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
          <div className="flex gap-4 pt-2">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="link-draw">
                {s.name} ↗
              </a>
            ))}
=======
  const socialLinks = [
    {
      icon: <Facebook size={20} />,
      href: 'https://www.facebook.com/share/1Buxv7SZ6c/',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      ),
      href: 'https://x.com/INNO_AI_VATORS',
    },
    {
      icon: <Linkedin size={20} />,
      href: 'https://www.linkedin.com/in/inno-ai-vators-620710411',
    },
    {
      icon: <Instagram size={20} />,
      href: 'https://www.instagram.com/inno_aivators?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    },
  ];

  return (
    <footer className="relative z-10 bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Logo + Description */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center">
                <img
                  src={logo}
                  alt="Innoaivators Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-3xl font-bold">Innoaivators</h3>
            </div>

            <p className="text-gray-400 mb-6">
              Transforming ideas into innovative digital solutions through
              cutting-edge technology and creative excellence.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {company.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service.name}>
                    <Link
                      to={service.path}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-2 lg:col-span-1">
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <MapPin size={20} className="mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Near Thanku Bakery, Thiruparankundram Rd, Pallivasal Complex,
                    Madurai, Tamil Nadu 625011
                  </span>
                </li>

                <li className="flex items-start">
                  <Phone size={20} className="mr-3 mt-1 flex-shrink-0" />
                  <span>+91 90877 86231</span>
                </li>

                <li className="flex items-start">
                  <Phone size={20} className="mr-3 mt-1 flex-shrink-0" />
                  <span>+91 95664 65970</span>
                </li>

                <li className="flex items-center">
                  <Mail size={20} className="mr-3 flex-shrink-0" />
                  <a
                    href="mailto:business@innoaivators.com"
                    className="hover:text-white transition-colors duration-300"
                  >
                    business@innoaivators.com
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500">
          <p>&copy; 2024 Innoaivators. All rights reserved.</p>

          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </a>
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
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
