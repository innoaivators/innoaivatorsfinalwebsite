import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

// Import local logos
import clientLogo1 from '../assets/clients/wetrek_new.png';
import clientLogo2 from '../assets/clients/glossix_new.png';
import clientLogo3 from '../assets/clients/nanofly_new.png';
import clientLogo4 from '../assets/clients/METALLICAGCC.png';
import clientLogo5 from '../assets/clients/PLANET_LIFE_HOLIDAYS.png';
import clientLogo6 from '../assets/clients/AATZY_TECHNOLOGY-removebg-preview.png';

const clients = [
  { logo: clientLogo1, name: "WE TREK TOURS & TRAVELS", url: "https://wetrekindia.com/" },
  { logo: clientLogo2, name: "GLOSSIX PRO", url: "https://glossixpro.com/" },
  { logo: clientLogo3, name: "NANOFLY INFOTECH", url: "https://nanoflyinfotech.com/" },
  { logo: clientLogo4, name: "METALLICA GCC", url: "https://metallicagcc.com/" },
  { logo: clientLogo5, name: "PLANET LIFE HOLIDAYS", url: "https://planetlifeholidays.com/" },
  { logo: clientLogo6, name: "AATZY TECHNOLOGY", url: "https://aatzy.com/" },
];

const duplicatedClients = [...clients, ...clients];

export function ClientCarousel() {
  return (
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
    </section>
  );
}
