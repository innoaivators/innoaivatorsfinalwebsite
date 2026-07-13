import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

import partnerLogo1 from '../assets/clients/AATZY_TECHNOLOGY-removebg-preview.png';


const partners = [
  { logo: partnerLogo1, name: 'AATZY TECHNOLOGY' },
 
];

export function PartnerSection() {
  return (
    <div className="bg-gray-900 py-12 mb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Our Associate Work Partner</h2>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          centeredSlides={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          speed={1000}
          className="mySwiper"
        >
          {partners.map((partner, index) => (
            <SwiperSlide key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="flex items-center justify-center h-28 transition-opacity duration-300 hover:opacity-80">
                <div className="flex items-center justify-center space-x-6 mx-auto max-w-md w-full px-4">
                  <div className="w-20 h-20 flex items-center justify-center">
                    <a href="https://aatzy.com/" target="_blank" rel="noopener noreferrer" className="block w-full h-full flex items-center justify-center">
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </a>
                  </div>
                  <div className="flex-1">
                    <span className="text-white font-extrabold text-sm md:text-base tracking-[0.2em] uppercase text-left whitespace-nowrap" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      {partner.name}
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
