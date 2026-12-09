import { Marquee } from './ui/Marquee';
import { SectionLabel } from './ui/Reveal';

import clientLogo1 from '../assets/clients/wetrek_new.png';
import clientLogo2 from '../assets/clients/glossix_new.png';
import clientLogo3 from '../assets/clients/nanofly_new.png';
import clientLogo4 from '../assets/clients/METALLICAGCC.png';
import clientLogo5 from '../assets/clients/PLANET_LIFE_HOLIDAYS.png';
import clientLogo6 from '../assets/clients/AATZY_TECHNOLOGY-removebg-preview.png';

const clients: { logo: string | null; name: string; url?: string }[] = [
  { logo: clientLogo1, name: 'We Trek Tours & Travels', url: 'https://wetrekindia.com/' },
  { logo: clientLogo2, name: 'Glossixpro', url: 'https://glossixpro.com/' },
  { logo: clientLogo3, name: 'Nanofly Infotech', url: 'https://nanoflyinfotech.com/' },
  { logo: clientLogo4, name: 'Metallica GCC', url: 'https://metallicagcc.com/' },
  { logo: clientLogo5, name: 'Planet Life Holidays', url: 'https://planetlifeholidays.com/' },
  { logo: clientLogo6, name: 'Aatzy Technology', url: 'https://aatzy.com/' },
  { logo: null, name: 'Agaram Solar Solutions' },
];

export function ClientCarousel() {
  return (
    <section className="border-y border-fg/10 py-16">
      <div className="mb-10 flex flex-col gap-2 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <SectionLabel index="05">trusted by</SectionLabel>
        <p className="label">clients &amp; partners — 2024 → now</p>
      </div>
      <Marquee duration={35}>
        {clients.map((client) => {
          const content = (
            <>
              {client.logo ? (
                <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-fg/10 bg-white p-2">
                  <img src={client.logo} alt={`${client.name} logo`} className="max-h-full max-w-full object-contain" />
                </span>
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-fg/20 font-mono text-xs uppercase">
                  {client.name.slice(0, 2)}
                </span>
              )}
              <span className="whitespace-nowrap text-3xl font-medium lowercase tracking-[-0.03em] text-fg/80 md:text-5xl">
                {client.name}
              </span>
            </>
          );
          return (
            <div key={client.name} className="mx-6 flex items-center gap-4 md:mx-10">
              {client.url ? (
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition-opacity hover:opacity-70"
                >
                  {content}
                </a>
              ) : (
                content
              )}
              <span className="ml-6 h-3 w-3 rounded-full bg-accent md:ml-10" />
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
