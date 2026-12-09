import { BrainCircuitIcon, BotIcon, WorkflowIcon, BarChart3Icon, ShieldIcon, ZapIcon } from 'lucide-react';
import { ServicePage, type ServicePageData } from '../components/service/ServicePage';

const data: ServicePageData = {
  path: '/ai-automations',
  seo: {
    title: 'AI & Machine Learning Automations',
    description:
      'Supercharge your business with autonomous AI agents and cognitive workflows. We build intelligent systems that reason, plan, and scale your operations beyond human limits.',
    canonical: 'https://innoaivators.com/ai-automations',
  },
  eyebrow: 'ai automations',
  title: { lines: ['the age of'], accent: 'automation.' },
  lead: 'Automating business processes with intelligent AI solutions. Improving efficiency, accuracy, and scalable growth.',
  metrics: [
    { value: '10x', label: 'ROI first year' },
    { value: '24/7', label: 'Autonomous ops' },
    { value: '0%', label: 'Human error' },
  ],
  animation: 'man_robot_workplace.json',
  technologies: ['OpenAI GPT-4', 'Anthropic Claude', 'Llama 2', 'LangChain', 'Pinecone', 'Hugging Face', 'TensorFlow', 'PyTorch', 'AutoGPT', 'Stable Diffusion', 'Midjourney', 'Zapier'],
  why: {
    subject: 'ai automation',
    answer:
      'Every business runs on repetitive work — answering the same questions, moving data between tools, chasing approvals. AI automation takes that load off your team. Intelligent agents work around the clock, make fewer mistakes, and scale instantly, so your people can focus on the decisions and relationships that actually grow the business.',
  },
  capabilities: {
    eyebrow: 'singularity',
    heading: 'Beyond human limits',
    sub: 'Scalable intelligence for the modern enterprise.',
  },
  features: [
    { icon: BrainCircuitIcon, title: 'Cognitive Workflows', description: 'Agents that reason, plan, and execute complex tasks. We replace rigid scripts with adaptive neural networks.' },
    { icon: BotIcon, title: 'Intelligent Chatbots', description: 'Customer service that actually feels human. NLP engines that understand context, sentiment, and nuance.' },
    { icon: WorkflowIcon, title: 'End-to-End Orchestration', description: 'Seamlessly connect your CRM, ERP, and legacy systems into a unified, self-driving ecosystem.' },
    { icon: BarChart3Icon, title: 'Predictive Analytics', description: 'Don’t just react to data — anticipate it. Forecast trends, churn, and revenue with military-grade precision.' },
    { icon: ShieldIcon, title: 'Ethical AI Guardrails', description: 'Innovation with integrity. Robust safety layers ensure your AI aligns with your brand values and compliance.' },
    { icon: ZapIcon, title: 'Instant Scalability', description: 'Spin up thousands of virtual agents in seconds. Handle Black Friday spikes without hiring a single temp.' },
  ],
  process: {
    eyebrow: 'deployment',
    heading: 'Intelligence\nintegrated.',
    steps: [
      { title: 'Audit & Opportunity', description: 'We analyze your workflows to identify high-friction bottlenecks ripe for intelligent automation.' },
      { title: 'Model Selection', description: 'Choosing the right brain for the job. GPT-4, Claude, or custom fine-tuned LLaMA models hosted privately.' },
      { title: 'Integration & Training', description: "Connecting the AI to your data silos and training it on your company's unique knowledge base." },
      { title: 'Autonomous Deployment', description: 'Live testing, monitoring, and continuous reinforcement learning to improve performance over time.' },
    ],
  },
  cta: {
    heading: 'Ready to automate',
    accent: 'your business?',
    body: 'We use AI to automate tasks, reduce manual work, and improve efficiency. Helping your business save time, reduce costs, and scale faster.',
    button: 'Deploy AI agent',
  },
};

export function AIAutomations() {
  return <ServicePage data={data} />;
}
