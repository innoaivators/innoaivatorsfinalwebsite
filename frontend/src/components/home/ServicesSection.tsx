import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { SERVICES_DATA } from '../../config/constants';
import { LineReveal, SectionLabel } from '../ui/Reveal';

const TAGS: Record<string, string[]> = {
  'Web Development': ['react', 'next.js', 'cms', 'e-commerce'],
  'App Development': ['ios', 'android', 'flutter', 'react native'],
  'IoT Development': ['sensors', 'firmware', 'dashboards', 'edge'],
  'AI Automations': ['agents', 'llm workflows', 'chatbots', 'rpa'],
  'Digital Marketing': ['seo', 'performance', 'social', 'content'],
};

export function ServicesSection() {
  const [active, setActive] = useState<number | null>(null);
  const lastActiveRef = useRef(0);
  if (active !== null) lastActiveRef.current = active;

  const listRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<{ left: number; top: number } | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const refreshRect = () => {
    const rect = listRef.current?.getBoundingClientRect();
    if (rect) rectRef.current = { left: rect.left, top: rect.top };
  };

  useEffect(() => {
    window.addEventListener('scroll', refreshRect, { passive: true });
    window.addEventListener('resize', refreshRect, { passive: true });
    return () => {
      window.removeEventListener('scroll', refreshRect);
      window.removeEventListener('resize', refreshRect);
    };
  }, []);

  const onMove = (e: ReactPointerEvent) => {
    if (!rectRef.current) refreshRect();
    const rect = rectRef.current;
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <section id="services" className="theme-dark relative scroll-mt-20 px-5 py-28 md:px-10 md:py-36">
      <div className="mb-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="02">services</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <LineReveal
            className="display text-6xl md:text-8xl"
            lines={[
              'what we',
              <>
                <span className="accent-serif text-accent">make</span> for you.
              </>,
            ]}
          />
          <p className="mt-6 max-w-lg text-muted">
            Comprehensive digital solutions tailored to your unique business needs — one team from first sketch to
            production.
          </p>
        </div>
      </div>

      <div
        ref={listRef}
        className="relative border-t border-fg/10"
        onPointerEnter={refreshRect}
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
      >
        {SERVICES_DATA.map((service, i) => (
          <Link
            key={service.title}
            to={service.link}
            data-cursor="view"
            onPointerEnter={() => setActive(i)}
            className="group relative grid grid-cols-12 items-center gap-4 border-b border-fg/10 py-7 md:py-10"
          >
            {/* hover fill */}
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg/[0.03] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100" />

            <span className="label relative col-span-2 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="display relative col-span-10 text-[11vw] transition-all duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-x-4 group-hover:text-accent md:col-span-6 md:text-[5.5vw]">
              {service.title.toLowerCase()}
            </h3>
            <div className="relative col-span-12 flex flex-wrap gap-2 md:col-span-4">
              {TAGS[service.title]?.map((t) => (
                <span key={t} className="label rounded-full border border-fg/15 px-3 py-1 text-fg/70">
                  {t}
                </span>
              ))}
              <p className="mt-3 w-full text-sm text-muted md:hidden">{service.description}</p>
            </div>
<<<<<<< HEAD
            <span className="relative col-span-1 hidden justify-self-end md:block">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-fg/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </span>
          </Link>
        ))}

        {/* Floating preview (desktop only) */}
        <motion.div
          className="pointer-events-none absolute left-0 top-0 z-20 hidden will-change-transform lg:block"
          style={{ x: sx, y: sy }}
        >
          <motion.div
            initial={false}
            animate={active !== null ? { opacity: 1, scale: 1, rotate: -3 } : { opacity: 0, scale: 0.6, rotate: -6 }}
            transition={{ duration: 0.4, ease: [0.7, 0, 0.2, 1] }}
            className="-translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative h-[260px] w-[360px] overflow-hidden rounded-xl border-4 border-fg bg-fg/5 shadow-2xl shadow-black/60">
              {SERVICES_DATA.map((s, i) => (
                <img
                  key={s.title}
                  src={s.backgroundImage.startsWith('http') ? `${s.backgroundImage}?auto=format&fit=crop&w=720&q=70` : s.backgroundImage}
                  alt=""
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-all duration-500 ${
                    active === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-accent mix-blend-multiply opacity-25" />
              <div className="absolute bottom-3 left-3 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-on-accent">
                {String((active ?? lastActiveRef.current) + 1).padStart(2, '0')} / {String(SERVICES_DATA.length).padStart(2, '0')}
              </div>
=======
            <div className="absolute inset-0 bg-black/90"></div>
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-secondary-silver mb-4">
                        Our Services
                    </h2>
                    <p className="text-xl text-gray-200 max-w-2xl mx-auto">
                        Comprehensive digital solutions tailored to your unique business
                        needs
                    </p>
                </motion.div>
                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={isLg ? 3 : 1}
                    loop={true}
                    coverflowEffect={{
                        rotate: 30,
                        stretch: 0,
                        depth: 200,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    modules={[EffectCoverflow, Pagination, SwiperNavigation, Autoplay]}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    className="mySwiper"
                >
                    {SERVICES_DATA.map((service, index) => (
                        <SwiperSlide key={index}>
                            <ServiceCard {...service} />
                        </SwiperSlide>
                    ))}
                </Swiper>
>>>>>>> 9dc528af93b2f6fb78a574eaf867a69cd25478d0
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
