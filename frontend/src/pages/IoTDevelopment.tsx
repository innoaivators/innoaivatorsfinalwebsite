import { CpuIcon, WifiIcon, DatabaseIcon, GaugeIcon, ShieldCheckIcon, NetworkIcon } from 'lucide-react';
import { ServicePage, type ServicePageData } from '../components/service/ServicePage';

const data: ServicePageData = {
  path: '/iot-development',
  seo: {
    title: 'IoT & Smart Systems Engineering',
    description:
      'Design and deploy industrial-grade IoT ecosystems. We build secure, scalable smart systems with edge intelligence and real-time data pipelines for the connected future.',
    canonical: 'https://innoaivators.com/iot-development',
  },
  eyebrow: 'iot development',
  title: { lines: ['custom'], accent: 'iot solutions.' },
  lead: 'Designing intelligent IoT solutions for connected ecosystems. Enhancing efficiency through secure, scalable smart systems.',
  metrics: [
    { value: '99.99%', label: 'Device uptime' },
    { value: '<50ms', label: 'Latency achieved' },
    { value: '10M+', label: 'Events / second' },
  ],
  animation: 'smart_city.json',
  technologies: ['AWS IoT Core', 'Azure IoT Hub', 'MQTT', 'OPC UA', 'CoAP', 'Rust', 'C++', 'Python', 'InfluxDB', 'Grafana', 'TensorFlow Lite', 'Kubernetes'],
  why: {
    subject: 'iot development',
    answer:
      "IoT transforms physical operations into digital intelligence. By connecting your assets, you gain real-time visibility, predictive maintenance capabilities, and data-driven insights that drive efficiency. Whether it's optimizing supply chains or creating smart products, IoT development bridges the gap between the physical and digital worlds, unlocking new value and competitive advantages.",
  },
  capabilities: {
    eyebrow: 'capabilities',
    heading: 'Industrial grade',
    sub: 'Robust solutions for mission-critical environments.',
  },
  features: [
    { icon: CpuIcon, title: 'Edge Intelligence', description: 'Run complex ML models directly on-device. We optimize firmware to process data where it’s created, reducing latency and cloud costs.' },
    { icon: WifiIcon, title: 'Universal Connectivity', description: 'Seamless mesh networking across protocols. BLE, LoRaWAN, NB-IoT, or 5G — we ensure your devices stay connected in any environment.' },
    { icon: DatabaseIcon, title: 'Real-Time Data Pipelines', description: 'Ingest millions of data points per second. Our scalable architectures turn raw telemetry into actionable business insights instantly.' },
    { icon: GaugeIcon, title: 'Predictive Maintenance', description: 'Stop failures before they happen. Advanced anomaly detection algorithms alert you to hardware degradation days in advance.' },
    { icon: ShieldCheckIcon, title: 'Zero-Trust Security', description: 'Hardware-backed attestation and end-to-end encryption. We treat every device as a fortress, securing your network from the edge in.' },
    { icon: NetworkIcon, title: 'Fleet Orchestration', description: 'Manage 10 or 10,000 devices with ease. OTA updates, remote diagnostics, and mass provisioning tools built for scale.' },
  ],
  process: {
    eyebrow: 'deployment',
    heading: 'Hardware to\nhyper-scale.',
    steps: [
      { title: 'Discovery & Blueprint', description: 'We audit your physical environment and business goals to architect a hardware-agnostic solution.' },
      { title: 'Prototyping & Firmware', description: 'Rapid hardware iteration and firmware development to validate sensor accuracy and connectivity.' },
      { title: 'Cloud Integration', description: 'Building the secure bridge between physical devices and your digital infrastructure/dashboard.' },
      { title: 'Global Deployment', description: 'Staged rollout strategies, field calibration, and handover to your operations team.' },
    ],
  },
  cta: {
    heading: 'Ready to connect',
    accent: 'your devices?',
    body: 'We build smart IoT solutions that link devices, systems, and data. Helping businesses monitor, automate, and grow efficiently.',
    button: 'Initialize network',
  },
};

export function IoTDevelopment() {
  return <ServicePage data={data} />;
}
