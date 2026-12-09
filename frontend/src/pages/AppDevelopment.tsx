import { SmartphoneIcon, LayersIcon, RocketIcon, CpuIcon, ShieldIcon, SparklesIcon } from 'lucide-react';
import { ServicePage, type ServicePageData } from '../components/service/ServicePage';

const data: ServicePageData = {
  path: '/app-development',
  seo: {
    title: 'Mobile App Development',
    description:
      'Expert iOS and Android app development using React Native, Flutter, and Native technologies. Build high-performance, secure, and user-centric mobile solutions.',
    canonical: 'https://innoaivators.com/app-development',
  },
  eyebrow: 'app development',
  title: { lines: ['android & ios'], accent: 'app development.' },
  lead: 'Transforming ideas into powerful mobile applications. Crafted for innovation, growth, and user engagement.',
  metrics: [
    { value: '4.9★', label: 'Avg. app store rating' },
    { value: '1M+', label: 'Active users supported' },
    { value: '99.9%', label: 'Crash-free sessions' },
  ],
  animation: 'mobile_app_development.json',
  technologies: ['React Native', 'SwiftUI', 'Kotlin', 'Flutter', 'TypeScript', 'GraphQL', 'Firebase', 'AWS Amplify', 'Supabase', 'App Center', 'Detox', 'Storybook'],
  why: {
    subject: 'app development',
    answer:
      "Mobile apps offer a direct channel to your customers, fostering higher engagement and brand loyalty. With push notifications, personalized experiences, and offline accessibility, an app keeps your business at your customers' fingertips. It's not just software; it's a strategic asset that drives retention and opens new revenue streams in a mobile-first world.",
  },
  capabilities: {
    eyebrow: 'capabilities',
    heading: 'Mobile first. Future ready.',
    sub: "We engineer apps that don't just work — they perform.",
  },
  features: [
    { icon: SmartphoneIcon, title: 'Native Excellence', description: 'Hand-crafted Swift and Kotlin experiences that leverage every ounce of platform power for unmatched performance.' },
    { icon: LayersIcon, title: 'Cross-Platform Unity', description: 'Build once, conquer everywhere. React Native and Flutter solutions that feel indistinguishable from native apps.' },
    { icon: RocketIcon, title: 'Rapid Engineering', description: 'Automated CI/CD pipelines and feature-flag deployments ensure you ship faster and break things less.' },
    { icon: CpuIcon, title: 'Edge Optimization', description: 'Battery-conscious, memory-efficient, and offline-first architectures for seamless usage in any environment.' },
    { icon: ShieldIcon, title: 'Bank-Grade Security', description: 'Biometric authentication, end-to-end encryption, and compliant data handling standard in every build.' },
    { icon: SparklesIcon, title: 'Experience First', description: 'Micro-interactions and gestures that delight users and turn daily tasks into satisfying moments.' },
  ],
  process: {
    eyebrow: 'the blueprint',
    heading: 'From sketch\nto app store.',
    steps: [
      { title: 'Product Strategy & Vision', description: 'We align your business goals with user needs to define a Minimum Lovable Product (MLP) roadmap.' },
      { title: 'UX/UI Engineering', description: 'From wireframes to pixel-perfect high-fidelity screens, we design for thumb-reach and eye-delight.' },
      { title: 'Core Development', description: 'Agile sprints with bi-weekly deliverables. You see the progress on your device, not just in reports.' },
      { title: 'Launch & Scale', description: 'ASO optimization, store submission management, and post-launch analytics to drive retention.' },
    ],
  },
  cta: {
    heading: 'Ready to launch your',
    accent: 'mobile app?',
    body: 'We turn your ideas into high-quality Android and iOS applications. Built for performance, usability, and real business growth.',
    button: 'Start building',
  },
};

export function AppDevelopment() {
  return <ServicePage data={data} />;
}
