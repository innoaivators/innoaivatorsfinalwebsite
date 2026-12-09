import { Marquee } from './ui/Marquee';
import { SectionLabel } from './ui/Reveal';

import clientLogo1 from '../assets/clients/wetrek_new.png';
import clientLogo2 from '../assets/clients/glossix_new.png';
import clientLogo3 from '../assets/clients/nanofly_new.png';
import clientLogo4 from '../assets/clients/METALLICAGCC.png';
import clientLogo5 from '../assets/clients/PLANET_LIFE_HOLIDAYS.png';
import clientLogo6 from '../assets/clients/AATZY_TECHNOLOGY-removebg-preview.png';

const clients = [
<<<<<<< HEAD
  { logo: clientLogo1, name: 'We Trek Tours & Travels' },
  { logo: clientLogo2, name: 'Glossixpro' },
  { logo: clientLogo3, name: 'Nanofly Infotech' },
  { logo: null, name: 'Agaram Solar Solutions' },
  { logo: null, name: 'Metallica Kuwait' },
  { logo: null, name: 'aatzy' },
=======
  { logo: clientLogo1, name: "WE TREK TOURS & TRAVELS", url: "https://wetrekindia.com/" },
  { logo: clientLogo2, name: "GLOSSIX PRO", url: "https://glossixpro.com/" },
  { logo: clientLogo3, name: "NANOFLY INFOTECH", url: "https://nanoflyinfotech.com/" },
  { logo: clientLogo4, name: "METALLICA GCC", url: "https://metallicagcc.com/" },
  { logo: clientLogo5, name: "PLANET LIFE HOLIDAYS", url: "https://planetlifeholidays.com/" },
  { logo: clientLogo6, name: "AATZY TECHNOLOGY", url: "https://aatzy.com/" },
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
];

export function ClientCarousel() {
  return (
<<<<<<< HEAD
    <section className="border-y border-fg/10 py-16">
      <div className="mb-10 flex flex-col gap-2 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <SectionLabel index="05">trusted by</SectionLabel>
        <p className="label">clients &amp; partners — 2024 → now</p>
      </div>
      <Marquee duration={35}>
        {clients.map((client) => (
          <div key={client.name} className="mx-6 flex items-center gap-4 md:mx-10">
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
            <span className="ml-6 h-3 w-3 rounded-full bg-accent md:ml-10" />
          </div>
        ))}
      </Marquee>
=======
    <section className="bg-gray-900 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">
          Our Clients & Partnerships
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          grabCursor={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          speed={4000}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          className="w-full continuous-slider"
        >
          {duplicatedClients.map((client, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-800 rounded-xl p-5 h-32 flex items-center gap-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">

                <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
                  {client.url ? (
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full h-full"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </a>
                  ) : (
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>

                <div className="flex-1">
                  <h3
                    className="text-white font-bold text-sm md:text-base uppercase tracking-wide"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {client.name}
                  </h3>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
    </section>
  );
}
