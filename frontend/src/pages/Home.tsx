import React, { Suspense } from 'react';
import { ClientCarousel } from '../components/ClientCarousel';

// Components
import { HeroSection } from '../components/home/HeroSection';
import { SEO } from '../components/SEO';
import { Marquee } from '../components/ui/Marquee';

// Lazy load below-the-fold sections
const WhatWeDoSection = React.lazy(() => import('../components/home/WhatWeDoSection').then(m => ({ default: m.WhatWeDoSection })));
const StatsSection = React.lazy(() => import('../components/home/StatsSection').then(m => ({ default: m.StatsSection })));
const ServiceShapesSection = React.lazy(() => import('../components/home/ServiceShapesSection').then(m => ({ default: m.ServiceShapesSection })));
const WhyChooseUsSection = React.lazy(() => import('../components/home/WhyChooseUsSection').then(m => ({ default: m.WhyChooseUsSection })));
const TestimonialsSection = React.lazy(() => import('../components/home/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })));

const BAND = ['ai automation', 'web development', 'app development', 'iot', 'digital marketing', 'ai agents'];

/** Black band, tilted like the logo's screen, with red markers. */
function ServiceBand() {
  return (
    <div className="theme-dark relative z-10 -rotate-[1.5deg] scale-[1.02] py-5">
      <Marquee duration={28}>
        {BAND.map((word, i) => (
          <span key={word} className="flex items-center">
            <span
              className={`mx-6 whitespace-nowrap text-4xl md:text-6xl ${
                i % 2 ? 'font-serif italic' : 'font-semibold lowercase tracking-[-0.04em]'
              }`}
            >
              {word}
            </span>
            <span className="h-4 w-4 rounded-full bg-accent md:h-5 md:w-5" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function Home() {
  return (
    <div>
      <SEO
        title="InnoAivators | AI & Digital Transformation Partner"
        description="Transform your vision into high-impact digital products. Professional AI automation, web engineering, and app development to scale your business with precision."
        canonical="https://innoaivators.com/"
      />

      <HeroSection />
      <ServiceBand />

      <Suspense fallback={<div className="h-20" />}>
        <WhatWeDoSection />
        <ServiceShapesSection />
        <StatsSection />
        <WhyChooseUsSection />
        <ClientCarousel />
        <TestimonialsSection />
      </Suspense>
    </div>
  );
}
