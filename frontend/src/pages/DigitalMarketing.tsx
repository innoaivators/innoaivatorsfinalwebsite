import { SearchIcon, MousePointerClickIcon, PenToolIcon, UsersIcon, MailIcon, BarChart3Icon } from 'lucide-react';
import { ServicePage, type ServicePageData } from '../components/service/ServicePage';

const data: ServicePageData = {
  path: '/digital-marketing',
  seo: {
    title: 'Growth Marketing & SEO',
    description:
      'Result-driven digital marketing strategies to flood your funnel with high-intent leads. We specialize in SEO domination, performance PPC, and viral growth loops that scale your revenue.',
    canonical: 'https://innoaivators.com/digital-marketing',
  },
  eyebrow: 'digital marketing',
  title: { lines: ['result-driven'], accent: 'digital marketing.' },
  lead: 'Driving brand growth through data-driven digital marketing strategies. Delivering measurable results across every online channel.',
  metrics: [
    { value: '300%', label: 'Avg. traffic growth' },
    { value: '4x', label: 'ROAS improvement' },
    { value: '#1', label: 'Search rankings' },
  ],
  animation: 'proksy_digital.json',
  technologies: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Google Analytics 4', 'Search Console', 'SEMrush', 'Ahrefs', 'HubSpot', 'Mailchimp', 'Canva', 'Hotjar', 'Looker Studio'],
  why: {
    subject: 'digital marketing',
    answer:
      "In a crowded digital landscape, visibility is currency. Digital marketing isn't just about ads; it's about building a data-driven engine that consistently attracts, engages, and converts your ideal customers. It amplifies your brand's voice, targets the right audience with laser precision, and delivers measurable ROI that fuels sustainable business growth.",
  },
  capabilities: {
    eyebrow: 'tactics',
    heading: 'Growth hacking',
    sub: 'Comprehensive strategies to capture market share.',
  },
  features: [
    { icon: SearchIcon, title: 'SEO Domination', description: 'We don’t just rank keywords; we own the SERPs. Technical, on-page, and authority building that outlasts algorithm updates.' },
    { icon: MousePointerClickIcon, title: 'Performance PPC', description: 'Sniper-targeted ad campaigns on Google, Meta, and LinkedIn. We optimize for CPA and LTV, not just vanity clicks.' },
    { icon: PenToolIcon, title: 'Content Strategy', description: 'Stories that sell. Thought leadership, whitepapers, and viral video assets that position you as the industry authority.' },
    { icon: UsersIcon, title: 'Social & Community', description: 'Building tribes, not just followers. Engagement strategies that turn passive scrollers into brand evangelists.' },
    { icon: MailIcon, title: 'Retention Loops', description: 'Email and SMS flows that work on autopilot. We maximize customer lifetime value through hyper-personalization.' },
    { icon: BarChart3Icon, title: 'Data Attribution', description: 'The truth about your spend. Advanced tracking pixels and server-side tagging to know exactly where every rupee goes.' },
  ],
  process: {
    eyebrow: 'methodology',
    heading: 'Total market\ndomination.',
    steps: [
      { title: 'Market Penetration', description: 'Identifying the blue oceans in your niche where competition is low and demand is untapped.' },
      { title: 'Amplification', description: 'Deploying omnichannel campaigns to flood your funnel with high-intent qualified leads.' },
      { title: 'Conversion Optimization', description: 'A/B testing landing pages and offers to squeeze maximum revenue from every visitor.' },
      { title: 'Viral Expansion', description: 'Creating referral loops and brand equity that generates organic growth compounding over time.' },
    ],
  },
  cta: {
    heading: 'Ready to reach',
    accent: 'the right audience?',
    body: 'We help your business grow online through targeted digital marketing. Attract customers, increase visibility, and boost conversions.',
    button: 'Start campaign',
  },
};

export function DigitalMarketing() {
  return <ServicePage data={data} />;
}
