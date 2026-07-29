import {
  BookOpen,
  Bot,
  BrainCircuit,
  Building2,
  CarFront,
  Code,
  Cpu,
  Gauge,
  Gavel,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Languages,
  LineChart,
  Lock,
  Microscope,
  Newspaper,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sigma,
  Tags,
  Target,
  Terminal,
  TrendingUp,
  UsersRound,
  Wrench,
  Zap,
} from 'lucide-react'

import type {
  CareerTrack,
  Feature,
  Industry,
  LifecycleStage,
  Metric,
  NavLink,
  Resource,
  Service,
} from '@/types'

export const COMPANY = {
  name: 'Lupin',
  tagline: 'Human Intelligence for Frontier AI',
  mission:
    'Helping AI companies build smarter, safer, and more reliable AI through expert human intelligence.',
  email: 'hello@lupin.ai',
} as const

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Careers', href: '#careers' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
]

/** Stable id list for the navbar scroll-spy. */
export const SECTION_IDS: readonly string[] = NAV_LINKS.map((link) =>
  link.href.replace('#', ''),
)

export const METRICS: readonly Metric[] = [
  { value: 99.5, decimals: 1, suffix: '%', label: 'Quality Accuracy' },
  { value: 40, suffix: '+', label: 'Languages Supported' },
  { value: 100, suffix: '+', label: 'Domain Specialists' },
  { display: '24/7', label: 'Operations' },
]

export const SERVICES: readonly Service[] = [
  {
    channel: 'CH.01',
    icon: Tags,
    title: 'Data Annotation',
    description: 'High-quality human-labelled datasets for AI training.',
  },
  {
    channel: 'CH.02',
    icon: Gauge,
    title: 'Model Evaluation',
    description: 'Human evaluation to improve AI performance and reliability.',
  },
  {
    channel: 'CH.03',
    icon: Scale,
    title: 'RLHF',
    description: 'Preference-based feedback for aligning AI behaviour.',
  },
  {
    channel: 'CH.04',
    icon: Terminal,
    title: 'Prompt Engineering',
    description: 'Creating and refining prompts for better AI outputs.',
  },
  {
    channel: 'CH.05',
    icon: ShieldCheck,
    title: 'AI Safety',
    description: 'Testing models for robustness, safety, and reliability.',
  },
  {
    channel: 'CH.06',
    icon: UsersRound,
    title: 'Managed AI Teams',
    description: 'Dedicated experts that scale with your AI projects.',
  },
]

export const FEATURES: readonly Feature[] = [
  {
    icon: BrainCircuit,
    title: 'Human Expertise',
    description:
      'Specialists with real domain depth — clinicians, lawyers, engineers, linguists — not general crowd workers.',
  },
  {
    icon: Target,
    title: 'Quality First',
    description:
      'Multi-pass review and adjudication on every batch, with agreement scores you can audit.',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description:
      'SOC 2 aligned controls, isolated environments, and full traceability for sensitive data.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Teams',
    description:
      'Ramp from a pilot pod to hundreds of specialists without losing calibration.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'Follow-the-sun operations keep throughput steady against tight training deadlines.',
  },
  {
    icon: Handshake,
    title: 'Long-term Partnership',
    description:
      'Embedded teams that learn your rubric and improve with every model generation.',
  },
]

export const LIFECYCLE: readonly LifecycleStage[] = [
  { label: 'Collect', note: 'Sourcing and curating raw data' },
  { label: 'Annotate', note: 'Expert labelling at scale' },
  { label: 'Validate', note: 'Multi-pass QA and adjudication' },
  { label: 'Train', note: 'Structured, training-ready datasets' },
  { label: 'Evaluate', note: 'Human scoring against your rubric' },
  { label: 'Deploy', note: 'Continuous monitoring in production' },
]

export const INDUSTRIES: readonly Industry[] = [
  { icon: HeartPulse, name: 'Healthcare' },
  { icon: Landmark, name: 'Finance' },
  { icon: Gavel, name: 'Legal' },
  { icon: ShoppingBag, name: 'Retail' },
  { icon: Bot, name: 'Robotics' },
  { icon: CarFront, name: 'Autonomous Systems' },
  { icon: GraduationCap, name: 'Education' },
  { icon: Building2, name: 'Enterprise AI' },
]

export const CAREER_TRACKS: readonly CareerTrack[] = [
  { icon: Cpu, name: 'AI', detail: 'Evaluation and alignment' },
  { icon: Wrench, name: 'Engineering', detail: 'Tooling and pipelines' },
  { icon: Sigma, name: 'Mathematics', detail: 'Reasoning and proofs' },
  { icon: Code, name: 'Coding', detail: 'Code quality and review' },
  { icon: Languages, name: 'Languages', detail: '40+ locales' },
  { icon: Microscope, name: 'Research', detail: 'Methods and rubrics' },
]

export const RESOURCES: readonly Resource[] = [
  {
    icon: Newspaper,
    title: 'Blog',
    description: 'Field notes on evaluation, annotation quality, and alignment work.',
    meta: 'Updated weekly',
  },
  {
    icon: LineChart,
    title: 'Case Studies',
    description: 'How frontier labs measurably improved models with expert human data.',
    meta: '12 studies',
  },
  {
    icon: BookOpen,
    title: 'Guides',
    description: 'Practical playbooks for building rubrics, taskings, and QA loops.',
    meta: 'Free to read',
  },
]

export const FOOTER_COLUMNS: readonly { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Data Annotation', href: '#services' },
      { label: 'Model Evaluation', href: '#services' },
      { label: 'RLHF', href: '#services' },
      { label: 'AI Safety', href: '#services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '#careers' },
      { label: 'Industries', href: '#industries' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Blog', href: '#resources' },
      { label: 'Case Studies', href: '#resources' },
      { label: 'Guides', href: '#resources' },
      { label: 'Lifecycle', href: '#lifecycle' },
    ],
  },
]

/** What a prospect needs from us — drives the contact form's first field. */
export const ENGAGEMENT_OPTIONS = [
  'Data Annotation',
  'Model Evaluation',
  'RLHF',
  'Prompt Engineering',
  'AI Safety',
  'Managed AI Teams',
] as const
