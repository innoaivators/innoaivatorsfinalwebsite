import { LayoutIcon, ZapIcon, ShieldIcon, SmartphoneIcon, LayersIcon, SparklesIcon } from 'lucide-react';
import { ServicePage, type ServicePageData } from '../components/service/ServicePage';

const data: ServicePageData = {
  path: '/web-development',
  seo: {
    title: 'Modern Web Engineering',
    description:
      'Transform your business with high-performance web solutions. We build immersive, blazingly fast, and enterprise-grade secure websites that drive conversions and scale with your growth.',
    canonical: 'https://innoaivators.com/web-development',
  },
  eyebrow: 'web development',
  title: { lines: ['modern web'], accent: 'development solutions.' },
  lead: 'Building powerful websites that represent your brand. Driving growth through modern, user-focused web solutions.',
  metrics: [
    { value: '3s', label: 'Max load time' },
    { value: '99.9%', label: 'Uptime guarantee' },
    { value: 'SEO', label: 'Optimized core' },
  ],
  animation: 'responsive_xperience.json',
  technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'GraphQL', 'AWS', 'Docker', 'WebAssembly'],
  why: {
    subject: 'web development',
    answer:
      "In today's digital-first world, your website is your 24/7 storefront, brand ambassador, and primary sales channel. A professional web presence establishes credibility, expands your reach beyond geographical boundaries, and provides a platform to engage with your audience on their terms. It's not just about having a website; it's about having a powerful tool that drives business growth.",
  },
  capabilities: {
    eyebrow: 'capabilities',
    heading: 'Mastery of the craft',
    sub: 'We create distinct digital identities that leave lasting impressions.',
  },
  features: [
    { icon: LayoutIcon, title: 'Immersive UX/UI', description: 'We don’t just design pages; we craft journeys. Interfaces that feel intuitive, fluid, and unmistakably premium across all devices.' },
    { icon: ZapIcon, title: 'Blazing Fast Performance', description: 'Speed is a feature. We optimize every byte with edge caching, code splitting, and next-gen build tools for instant load times.' },
    { icon: ShieldIcon, title: 'Enterprise-Grade Security', description: 'Sleep soundly knowing your digital assets are fortified with industry-leading security protocols and compliance standards.' },
    { icon: SmartphoneIcon, title: 'Mobile-First Architecture', description: 'Flawless execution on every screen. We build for the mobile majority without compromising the desktop experience.' },
    { icon: LayersIcon, title: 'Scalable Systems', description: 'Future-proof foundations. Our modular architecture grows with your business, handling traffic spikes with grace.' },
    { icon: SparklesIcon, title: 'Conversion Driven', description: 'Beauty with purpose. Every element is strategically placed to guide users towards your key business objectives.' },
  ],
  process: {
    eyebrow: 'our process',
    heading: 'Precision\nengineering.',
    steps: [
      { title: 'Discovery & Strategy', description: 'We dive deep into your brand, goals, and audience to build a roadmap that aligns technology with business value.' },
      { title: 'Design & Prototyping', description: 'Visualizing the vision. We create interactive high-fidelity prototypes to ensure every interaction feels right before we code.' },
      { title: 'Agile Development', description: 'Iterative, transparent coding sprints. We build robust, clean code with regular check-ins and demos.' },
      { title: 'Launch & Growth', description: 'Seamless deployment is just the beginning. We monitor, optimize, and iterate to keep you ahead of the curve.' },
    ],
  },
  cta: {
    heading: 'Ready to take your',
    accent: 'business online?',
    body: 'We create modern, user-friendly websites tailored to your goals. Build trust, attract customers, and grow with a strong web presence.',
    button: 'Go online',
  },
};

export function WebDevelopment() {
  return <ServicePage data={data} />;
}
