export type TechDepth = 'hands-on' | 'researched' | 'conceptual';

export interface TechCapability {
  name: string;
  depth: TechDepth;
}

export interface TechnicalDomain {
  id: string;
  title: string;
  items: TechCapability[];
}

export interface LogoAsset {
  src: string;
  alt: string;
  sizeClass: string;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  logo: LogoAsset;
  teaser: string;
  details: string[];
  link?: { label: string; href: string };
}

export interface CommunityEntry {
  id: string;
  organization: string;
  role: string;
  timeframe: string;
  logo: LogoAsset;
  summary: string;
  note: string;
}

export type SelectedWorkWeight = 'fuller' | 'brief';

export interface ProjectEntry {
  id: string;
  title: string;
  context?: string;
  weight: SelectedWorkWeight;
  summary: string;
  detail?: string;
  link?: { label: string; href: string };
}

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  category: JournalCategory;
  summary: string;
  body: string;
}

export type JournalCategory =
  | 'Linux'
  | 'OpenStack'
  | 'Kubernetes'
  | 'Networking'
  | 'Cloud Infrastructure'
  | 'Automation'
  | 'Observability'
  | 'Experiments'
  | 'Personal Notes';

export type SiteTab = 'home' | 'work' | 'projects' | 'domains' | 'community' | 'notes';

export interface GreetingItem {
  text: string;
  lang: string;
  script:
    | 'latin'
    | 'devanagari'
    | 'hangul'
    | 'bengali'
    | 'cyrillic'
    | 'hanzi'
    | 'tamil'
    | 'sinhala';
  label: string;
}

export const HERO_GREETINGS: readonly GreetingItem[] = [
  { text: 'Hello', lang: 'en', script: 'latin', label: 'English' },
  { text: 'नमस्ते', lang: 'ne', script: 'devanagari', label: 'Nepali' },
  { text: '안녕하세요', lang: 'ko', script: 'hangul', label: 'Korean' },
  { text: 'নমস্কার', lang: 'bn', script: 'bengali', label: 'Bengali' },
  { text: 'Привет', lang: 'ru', script: 'cyrillic', label: 'Russian' },
  { text: 'प्रणाम', lang: 'mai', script: 'devanagari', label: 'Maithili' },
  { text: '你好', lang: 'zh', script: 'hanzi', label: 'Chinese' },
  { text: 'வணக்கம்', lang: 'ta', script: 'tamil', label: 'Tamil' },
  { text: 'Hallo', lang: 'de', script: 'latin', label: 'German' },
  { text: 'ආයුබෝවන්', lang: 'si', script: 'sinhala', label: 'Sinhala' },
  { text: 'Hola', lang: 'es', script: 'latin', label: 'Spanish' },
  { text: 'ज्वजलपा', lang: 'new', script: 'devanagari', label: 'Newari' },
] as const;

export interface PersonalInterest {
  id: 'mythology' | 'linguistics' | 'philosophy' | 'astronomy' | 'literature' | 'hiking';
  label: string;
}

export const PERSONAL_INTERESTS: readonly PersonalInterest[] = [
  { id: 'mythology', label: 'Mythology' },
  { id: 'linguistics', label: 'Text Linguistics' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'astronomy', label: 'Astronomy' },
  { id: 'literature', label: 'Literature' },
  { id: 'hiking', label: 'Hiking' },
] as const;

export const ALAN_KAY_QUOTE = {
  text: 'The Internet was done so well that most people think of it as a natural resource like the Pacific Ocean, rather than something that was man-made. When was the last time a technology with a scale like that was so error-free?',
  attribution: '— Alan Kay, Dr Dobb’s Journal (2012)',
} as const;

export const CARL_SAGAN_QUOTE = {
  text: 'There is perhaps no better demonstration of the folly of human conceits than this distant image of our tiny world. To me, it underscores our responsibility to deal more kindly with one another, and to preserve and cherish the pale blue dot, the only home we’ve ever known.',
  attribution: '— Carl Sagan, Pale Blue Dot (1994)',
  href: 'https://youtu.be/wupToqz1e2g?si=r7E1bGtGZLdlW_6p',
} as const;

export const SITE_PROFILE = {
  name: 'Atul Kayastha',
  domain: 'atulkayastha.com.np',
  location: 'Nepal',
  openingParagraph:
    'Based in Nepal. By day I work with Linux and open-source clouds; the rest of the time goes to curiosity, quiet places, and whatever else catches my attention. Just a small corner of the internet to keep a few projects and pieces of life in one place.',
  beyondHeadline: 'Not everything needs to run in a terminal.',
  beyondParagraphs: [
    'Away from work, I spend time hiking, travelling to unfamiliar places, and seeing how different people and cultures live. I enjoy photography, listening to music, and reading when I want to slow down.',
    'Every now and then I also enjoy getting lost in a good conversation or a philosophical question that does not really have a neat answer. None of this is a productivity habit or a work-life strategy; it is just the rest of my life.',
  ],
  contactPrompt:
    'If you’d like to catch up, talk about Linux or open source, or just say hi, feel free to reach out.',
  contact: {
    email: 'atulkayastha1@gmail.com',
    whatsapp: {
      label: 'WhatsApp (+977 982-4105411)',
      href: 'https://wa.me/9779824105411',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/atulkayastha',
    },
    canopyx: {
      label: 'Canopyˣ',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
} as const;

export const NAV_TABS: readonly { id: Exclude<SiteTab, 'notes'>; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'domains', label: 'Domains', href: '#domains' },
  { id: 'community', label: 'Community', href: '#community' },
] as const;

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'canonical',
    organization: 'Canonical',
    role: 'Cloud Support Engineer',
    period: 'Present',
    logo: {
      src: '/logos/canonical.svg',
      alt: 'Canonical logo',
      sizeClass: 'h-[17px] sm:h-[18px]',
    },
    teaser:
      'My current chapter, working on Linux and open-source cloud issues alongside the people running them.',
    details: [
      'Most days involve looking closely at systems that are misbehaving in ways the docs do not always cover, tracing what is actually happening across Linux, networking, storage, and open-source cloud tooling.',
      'A big part of the job is simply being calm and clear with people while working through a tricky problem together.',
    ],
  },
  {
    id: 'canopyx',
    organization: 'Canopyˣ',
    role: 'Co-founder',
    period: 'Early-stage',
    logo: {
      src: '/logos/canopyx.svg',
      alt: 'Canopyˣ wordmark',
      sizeClass: 'h-[23px] sm:h-[25px]',
    },
    teaser:
      'A small venture started alongside day-to-day work, exploring practical server, network, and software projects.',
    details: [
      'The idea is straightforward: help local teams think sensibly about servers, networks, and practical tooling without over-complicating things.',
    ],
    link: {
      label: 'canopyx.mandap.com.np',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
  {
    id: 'nepalcloud',
    organization: 'NepalCloud',
    role: 'Cloud & Linux Infrastructure',
    period: '~3 years · Remote',
    logo: {
      src: '/logos/nepalcloud.png',
      alt: 'NepalCloud logo',
      sizeClass: 'h-[21px] sm:h-[22px]',
    },
    teaser:
      'The stretch with Linux and OpenStack where most of my infrastructure instincts took shape.',
    details: [
      'Worked day-to-day on Linux systems, OpenStack IaaS infrastructure, virtualization, networking, and configuration management.',
      'What made those years especially formative was having real room for R&D: trying unfamiliar tools in lab environments, breaking setups to see why they failed, and gradually building comfort with how cloud platforms behave under real use.',
    ],
  },
  {
    id: 'gurzu',
    organization: 'Gurzu Inc.',
    role: 'Infrastructure Engineer',
    period: 'Sep 2022 – Mar 2023',
    logo: {
      src: '/logos/gurzu.png',
      alt: 'Gurzu Inc. logo',
      sizeClass: 'h-[20px] w-[20px] sm:h-[21px] sm:w-[21px]',
    },
    teaser:
      'Moved into infrastructure from IT administration, looking after on-premise servers, internal tools, and day-to-day coordination.',
    details: [
      'Put together more consistent setups for the team while sitting between what IT needed and how non-technical decision-makers viewed trade-offs.',
    ],
  },
  {
    id: 'star-hospital',
    organization: 'Star Hospital Ltd.',
    role: 'IT Supervisor',
    period: 'Nov 2020 – Sep 2021',
    logo: {
      src: '/logos/star-hospital.png',
      alt: 'Star Hospital Ltd. logo',
      sizeClass: 'h-[22px] sm:h-[24px]',
    },
    teaser:
      'Led the hospital IT team and deployed field systems at Tribhuvan International Airport during COVID-19 testing.',
    details: [
      'Kept clinical equipment and networks steady through busy days, and learned to work calmly when timelines were tight and downtime was not an option.',
    ],
  },
];

export const COMMUNITY_ENTRY: CommunityEntry = {
  id: 'nosk',
  organization: 'NOSK (Nepal Open Source Klub)',
  role: 'Executive Manager',
  timeframe: 'Two years',
  logo: {
    src: '/logos/nosk.png',
    alt: 'NOSK logo',
    sizeClass: 'h-[23px] sm:h-[25px]',
  },
  summary:
    'Helped organise Software Freedom Day for two consecutive years alongside students and volunteers across Nepal’s open-source community.',
  note:
    'A lot of what I enjoy happens around people as much as machines: helping people getting started with Linux, sharing notes, and figuring things out together when someone gets stuck.',
};

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    id: 'linux-systems',
    title: 'Linux & Systems',
    items: [
      { name: 'Debian & Ubuntu', depth: 'hands-on' },
      { name: 'System administration & troubleshooting', depth: 'hands-on' },
      { name: 'Service & storage diagnostics', depth: 'hands-on' },
      { name: 'Bare-metal & out-of-band server operations', depth: 'hands-on' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    title: 'Private Cloud & Virtualization',
    items: [
      { name: 'OpenStack', depth: 'hands-on' },
      { name: 'Kolla-Ansible', depth: 'hands-on' },
      { name: 'Proxmox VE & KVM', depth: 'hands-on' },
      { name: 'IaaS operations & security groups', depth: 'hands-on' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    items: [
      { name: 'Linux networking', depth: 'hands-on' },
      { name: 'pfSense', depth: 'hands-on' },
      { name: 'VLANs & VXLAN', depth: 'hands-on' },
      { name: 'Cloud & container networking', depth: 'researched' },
      { name: 'Network virtualization & load balancing', depth: 'conceptual' },
    ],
  },
  {
    id: 'containers-cloud-native',
    title: 'Containers & Cloud-Native',
    items: [
      { name: 'Kubernetes', depth: 'researched' },
      { name: 'Cilium & eBPF', depth: 'researched' },
      { name: 'LoxiLB', depth: 'researched' },
      { name: 'Rancher & Gardener', depth: 'researched' },
    ],
  },
  {
    id: 'automation-delivery',
    title: 'Automation',
    items: [
      { name: 'Ansible', depth: 'hands-on' },
      { name: 'GitLab CI/CD', depth: 'hands-on' },
      { name: 'Workflow automation', depth: 'hands-on' },
      { name: 'Configuration management', depth: 'hands-on' },
    ],
  },
  {
    id: 'observability',
    title: 'Observability',
    items: [
      { name: 'Prometheus & Grafana', depth: 'hands-on' },
      { name: 'Elasticsearch, Logstash & Kibana (ELK)', depth: 'hands-on' },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'personal-openstack-lab',
    title: 'Personal OpenStack and Linux lab',
    weight: 'fuller',
    summary:
      'A multi-node OpenStack 2025.1 Epoxy environment running on Debian, deployed with Kolla-Ansible across separate deployment, control, and compute nodes with isolated networks.',
    detail:
      'I keep it around as a private sandbox to test configurations, trace packet paths, break things on purpose, and understand how the moving pieces behave before meeting similar issues elsewhere.',
  },
  {
    id: 'next-2019',
    title: 'NEXT 2019',
    weight: 'fuller',
    summary:
      'Proposed and led the first three-day technology expo at NCIT with a core team of ten students, sponsors, competitions, and guests from the tech and education communities.',
    detail:
      'Most of the real work was coordination, persuasion, and keeping a lot of moving parts calm over six months. It remains one of the things I am genuinely proud of.',
  },
  {
    id: 'booking-management-tool',
    title: 'Booking management software for a local business',
    weight: 'fuller',
    summary:
      'Built a booking and internal coordination application through Canopyˣ aimed at untangling phone-based venue scheduling, hall selection, menu details, and kitchen handoffs.',
    detail:
      'A large part of the project was listening carefully to an initially skeptical owner and keeping the workflow simple enough that non-technical staff could actually use it comfortably.',
    link: {
      label: 'Canopyˣ',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Linux',
  'OpenStack',
  'Kubernetes',
  'Networking',
  'Cloud Infrastructure',
  'Automation',
  'Observability',
  'Experiments',
  'Personal Notes',
];
