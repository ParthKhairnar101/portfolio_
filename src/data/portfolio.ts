import bolodeskScreenshot from '../assets/bolodesk-live.png';
import thermalInput from '../assets/thermal-input.png';
import thermalOutput from '../assets/thermal-output.png';
import finexusApp from '../assets/finexus-app.png';
import orderflowApp from '../assets/orderflow-app.png';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'live' | 'video' | 'paper';
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  stack: string[];
  summary: string;
  contributions: {
    area: string;
    detail: string;
  }[];
  figures: {
    value: string;
    label: string;
  }[];
}

export interface ProjectMedia {
  kind: 'single' | 'pair';
  primary: {
    src: string;
    alt: string;
    caption: string;
  };
  secondary?: {
    src: string;
    alt: string;
    label: string;
  };
  primaryLabel?: string;
}

export interface ProjectTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  summary: string;
  problem: string;
  approach: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  steps?: {
    step: string;
    label: string;
    detail: string;
  }[];
  table?: ProjectTable;
  note?: string;
  team?: string;
  youtubeId?: string;
  stack: string[];
  links: ProjectLink[];
  media: ProjectMedia;
}

export const profile = {
  name: 'Parth Khairnar',
  role: 'Software Engineer',
  headline: 'I build the systems that make products work.',
  summary:
    'Backend engineering, distributed infrastructure, and data pipelines, paired with AI-enabled product experiences.',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'VIT Chennai',
    graduation: 'July 2026',
    cgpa: '8.91 / 10',
  },
  contact: {
    email: 'pskhairnar1024@gmail.com',
    linkedin: 'https://www.linkedin.com/in/parth-khairnar-678330278/',
    github: 'https://github.com/ParthKhairnar101',
  },
};

export const navigation = [
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const experience: ExperienceItem[] = [
  {
    company: 'FischerJordan LLC',
    role: 'Software Engineering Intern (Backend)',
    period: 'Oct 2025 to Jun 2026',
    stack: ['Node.js', 'Redis', 'BullMQ', 'Vertex AI', 'PostgreSQL', 'REST APIs', 'Django'],
    summary:
      'Backend engineering across APIs, asynchronous job queues, vector search migration, and LLM-validated ingestion pipelines supporting a platform scaled past 500K users.',
    figures: [
      { value: '131', label: 'production pull requests' },
      { value: '30K+', label: 'daily active users on rewards' },
      { value: '24+', label: 'jobs migrated to BullMQ' },
      { value: '500K+', label: 'platform users supported' },
    ],
    contributions: [
      {
        area: 'Rewards & Ledger',
        detail:
          'Designed and shipped a streak-based gamification rewards system with asynchronous processing, idempotent reward issuance, and milestone tracking integrated with a ledger-backed payout system for 30K+ daily active users.',
      },
      {
        area: 'Vector Search & Ranking',
        detail:
          'Migrated search and autocomplete to Vertex AI vector search and implemented recommendation pipelines using vector similarity ranking and filtering.',
      },
      {
        area: 'Data Ingestion & Safety',
        detail:
          'Engineered product data ingestion using structured scraping and LLM validation, alongside blocked-identifier safety and moderation infrastructure.',
      },
      {
        area: 'Queue Reliability',
        detail:
          'Migrated 24+ background jobs to BullMQ worker queues, improving failure handling, retry reliability, and queue observability.',
      },
      {
        area: 'Internal Tooling',
        detail:
          'Built an internal employee rewards platform in Python and Django featuring nomination workflows, voting systems, and leaderboards.',
      },
    ],
  },
];

export const research = {
  organization: 'International Telecommunication Union',
  role: 'Independent AI Researcher',
  period: 'Jun 2025 to Jul 2025',
  title: 'Dynamic Threshold Adjustment for Credit Scoring',
  subtitle: 'An Adaptive Optimization Approach for Subprime Lending',
  venue: 'AI for Good Global Summit 2025, Geneva',
  publication: 'ITU AI for Good Innovate for Impact, Finance domain, page 610',
  paperUrl:
    'https://www.itu.int/net/epub/TSB/2025-AI-for-Good-Innovate-for-Impact/index.html#p=610',
  summary:
    'Static credit-scoring cutoffs miss shifting borrower behavior and macroeconomic conditions. This work develops an adaptive framework that dynamically adjusts loan approval thresholds using Bayesian optimization and posterior sampling.',
  methods: ['MCMC', 'Metropolis-Hastings', 'Bayesian Optimization', 'Hyperopt', 'LightGBM'],
  details: [
    { label: 'Evaluation dataset', value: '307,511 loan applications' },
    { label: 'Evaluation metrics', value: 'ROC-AUC and profit-score' },
    { label: 'Core model', value: 'LightGBM with K-fold cross validation' },
    { label: 'Threshold adaptation', value: 'MCMC posterior sampling (Metropolis-Hastings)' },
    { label: 'Hyperparameter tuning', value: 'Bayesian Optimization via Hyperopt' },
    { label: 'Published citation', value: 'ITU Finance domain, Use Case 10, page 610' },
  ],
};

export const projects: PortfolioProject[] = [
  {
    id: 'bolodesk',
    index: '01',
    title: 'BoloDesk',
    subtitle: 'Voice-first front desk and business operations interface',
    context: 'Selected for the finale of Scaler x Wispr Flow "India Runs on Voice"',
    summary:
      'Turns spoken customer conversations into structured business requests, built around Marathi-first voice interaction alongside English, Hindi, and Hinglish.',
    problem:
      'Small service businesses lose incoming requests when owners are mid-job and cannot type notes or parse unstructured voice messages.',
    approach:
      'Splits the workflow into three surfaces: business profile setup, a Marathi-first customer voice desk with transcript review and text fallback, and a structured owner request inbox.',
    highlights: [
      {
        title: 'Business Setup',
        detail:
          'Configures services, supported languages, operating hours, FAQs, custom request workflows, and escalation rules.',
      },
      {
        title: 'Customer Voice Desk',
        detail:
          'Marathi-first spoken intake with voice activity detection, editable transcript review, spoken confirmation, and text fallback.',
      },
      {
        title: 'Owner Request Inbox',
        detail:
          'Filterable queue displaying extracted fields, full transcripts, action timelines, and approve, reject, callback, or follow-up actions.',
      },
      {
        title: 'SQLite with WAL mode',
        detail:
          'Self-contained persistence allowing concurrent reads from the Owner Inbox during active conversation writes.',
      },
    ],
    steps: [
      { step: '01', label: 'Audio capture', detail: 'Voice activity detection frames spoken utterances.' },
      { step: '02', label: 'Transcription', detail: 'Sarvam STT (saaras:v4) converts PCM WAV audio to text.' },
      { step: '03', label: 'Workflow parsing', detail: 'Sarvam 105B and a deterministic state machine extract typed fields.' },
      { step: '04', label: 'Confirmation', detail: 'Sarvam TTS reads back details prior to submission or escalation.' },
      { step: '05', label: 'WAL persistence', detail: 'Express writes confirmed requests to SQLite (WAL).' },
    ],
    note: 'Self-contained hackathon prototype. Scope intentionally excludes outbound telephony, WhatsApp, payments, and calendar syncing.',
    youtubeId: '174sDriAOuI',
    stack: [
      'React',
      'TypeScript',
      'Express',
      'SQLite (WAL)',
      'Sarvam STT & TTS',
      'Sarvam 105B',
      'Voice activity detection',
    ],
    links: [
      { label: 'Live deployment', href: 'https://bolodesk-production.up.railway.app/', kind: 'live' },
      { label: 'Demo video', href: 'https://youtu.be/174sDriAOuI', kind: 'video' },
      { label: 'GitHub', href: 'https://github.com/ParthKhairnar101/bolodesk', kind: 'github' },
    ],
    media: {
      kind: 'single',
      primary: {
        src: bolodeskScreenshot,
        alt: 'Live BoloDesk Customer Voice Desk showing Arogya Care Dental and Diagnostics with English, Hindi, Hinglish, and Marathi selectors, appointment workflow, and services list',
        caption: 'Production capture from bolodesk-production.up.railway.app.',
      },
    },
  },
  {
    id: 'thermal-object-detection',
    index: '02',
    title: 'Thermal Object Detection',
    subtitle: 'Tiny object-aware multi-stage EfficientDet framework',
    context: 'Collaborative research project, VIT Chennai (2025)',
    team: 'Collaborative team: Aryan Raj, Tridib Chatterjee, and Parth Khairnar',
    summary:
      'Multi-stage blockwise thermal object detection pipeline built around EfficientDet-D3, pairing super-resolution preprocessing with adaptive anchor-box tuning on the FLIR ADAS dataset.',
    problem:
      'Small and partially occluded pedestrians and vehicles in low-visibility thermal imagery frequently lose detail under standard detectors.',
    approach:
      'Preprocesses FLIR ADAS thermal frames (10,742 training and 1,145 test images across 15 classes) with SRCNN and ESRGAN super-resolution before detection with adaptive anchor-box tuning.',
    highlights: [
      {
        title: 'Super-resolution preprocessing',
        detail:
          'Applies SRCNN and ESRGAN upscaling prior to feature extraction so small thermal silhouettes retain clearer boundaries.',
      },
      {
        title: 'Adaptive anchor-box tuning',
        detail:
          'Adjusts anchor scales to better fit tiny and partially occluded objects across crowded road scenes.',
      },
      {
        title: 'Tiny object AP gain',
        detail:
          'Reported tiny-object AP improved from 64.6% (ThermalDet baseline) to 77.3% on the FLIR test set.',
      },
      {
        title: 'Dataset preparation',
        detail:
          'Normalization and COCO-format annotation pipeline prepared across 10,742 training and 1,145 testing thermal frames.',
      },
    ],
    table: {
      caption: 'Reported FLIR test-set comparison (mAP @ IoU = 0.5) from repository README.',
      headers: ['Model', 'Person', 'Bike', 'Car', 'Overall mAP'],
      rows: [
        ['ThermalDet', '78.2%', '60.0%', '85.5%', '74.6%'],
        ['EfficientDet-D3 + Enhancements', '81.2%', '64.0%', '86.5%', '77.3%'],
      ],
    },
    stack: ['Python', 'EfficientDet-D3', 'SRCNN', 'ESRGAN', 'FLIR ADAS', 'COCO annotations'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ParthKhairnar101/Thermal-Object-Detection', kind: 'github' },
    ],
    media: {
      kind: 'pair',
      primaryLabel: 'Input',
      primary: {
        src: thermalInput,
        alt: 'Raw low-visibility thermal street image from FLIR ADAS dataset',
        caption: 'Sample FLIR ADAS input (left) and annotated detection output (right) from the repository.',
      },
      secondary: {
        src: thermalOutput,
        alt: 'Thermal street image with bounding boxes detecting pedestrians and vehicles with confidence scores',
        label: 'Output',
      },
    },
  },
  {
    id: 'finexus',
    index: '03',
    title: 'FiNexus: Distributed Ledger System',
    subtitle: 'Cross-platform DApp for transactions and smart contracts',
    context: "Top 25 Finalist, DevsHouse'24 National Hackathon (500+ teams)",
    summary:
      'Decentralized ledger application built for web and Android that lets users manage blockchain-backed transactions, deploy smart contracts, and store records securely.',
    problem:
      'Conventional transaction ledgers rely on centralized record-keeping, limiting independent verification of entries across participants.',
    approach:
      'Pairs a React web dashboard and Android client with Firebase authentication and database services alongside Solidity smart contracts for tamper-evident transaction handling.',
    highlights: [
      {
        title: 'Transaction Management',
        detail:
          'Users create, view, and manage recorded transactions with sender/receiver addresses, timestamps, block numbers, and fees.',
      },
      {
        title: 'Smart Contracts',
        detail:
          'Provides workflows to author and deploy Solidity smart contracts to record and verify application transactions.',
      },
      {
        title: 'Cross-Platform Access',
        detail:
          'Accessible via both the React web frontend and an accompanying Android client.',
      },
      {
        title: 'Firebase Integration',
        detail:
          'Handles user registration, authentication, and supporting application state alongside blockchain records.',
      },
    ],
    stack: ['React', 'Android', 'Firebase', 'Solidity', 'Blockchain', 'Tailwind CSS'],
    links: [
      { label: 'Live deployment', href: 'https://devshouse-six.vercel.app', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/ParthKhairnar101/devshouse', kind: 'github' },
    ],
    media: {
      kind: 'single',
      primary: {
        src: finexusApp,
        alt: 'FiNexus dashboard showing real-time value line chart and blockchain transaction history table',
        caption: 'Repository screenshot of the FiNexus web dashboard and transaction ledger.',
      },
    },
  },
  {
    id: 'orderflow',
    index: '04',
    title: 'OrderFlow',
    subtitle: 'Transactional order and inventory system in Java 21 / Spring Boot',
    context: 'Backend systems and concurrency engineering',
    summary:
      'Order and inventory platform demonstrating atomic stock reservation, idempotent order creation, optimistic locking, role-based API access, and PostgreSQL integration testing.',
    problem:
      'Concurrent order requests can oversell inventory or duplicate charges when retries hit unprotected endpoints without strict database guarantees.',
    approach:
      'Enforces consistency at both the service and PostgreSQL layers using idempotency keys with request fingerprinting, optimistic locking, Flyway migrations, and Testcontainers-backed tests.',
    highlights: [
      {
        title: 'Transactional stock reservation',
        detail:
          'Atomically reserves inventory on order placement and restores stock cleanly when orders are cancelled.',
      },
      {
        title: 'Idempotency & fingerprinting',
        detail:
          'Protected POST /api/v1/orders requires an Idempotency-Key header with request fingerprinting for safe client retries.',
      },
      {
        title: 'Optimistic locking & Flyway',
        detail:
          'Database constraints and versioned Flyway migrations guard concurrent updates in PostgreSQL.',
      },
      {
        title: 'RBAC & isolated playground',
        detail:
          'HTTP Basic auth separates ADMIN and OPERATOR roles while exposing an isolated anonymous demo workspace with RFC 9457 errors.',
      },
    ],
    note: 'Hosted on Render free tier, which sleeps after 15 minutes of inactivity; the first load after idle may take about a minute to wake.',
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JPA / Hibernate',
      'PostgreSQL',
      'Flyway',
      'JUnit',
      'Testcontainers',
      'Docker Compose',
    ],
    links: [
      { label: 'Live deployment', href: 'https://orderflow-nbmd.onrender.com/', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/ParthKhairnar101/orderflow', kind: 'github' },
    ],
    media: {
      kind: 'single',
      primary: {
        src: orderflowApp,
        alt: 'OrderFlow operations console displaying catalog items, available stock units, active orders, and order creation checkout panel',
        caption: 'Application console screenshot from the OrderFlow repository README (cropped to viewport).',
      },
    },
  },
];

export const skillCategories = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java'],
  },
  {
    category: 'Backend & Data',
    items: [
      'Node.js',
      'Express',
      'Django',
      'Spring Boot',
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'SQLite',
      'Message Queues',
      'REST APIs',
      'gRPC',
      'Webhooks',
      'Git',
      'Jest',
      'Pytest',
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'GitHub Actions'],
  },
  {
    category: 'AI & ML',
    items: [
      'TensorFlow',
      'Keras',
      'LangChain',
      'Vertex AI',
      'Vector Search',
      'LLM Applications',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Systems & Concepts',
    items: [
      'Distributed Systems',
      'Event-Driven Architecture',
      'Microservices',
      'API Design',
      'Data Pipelines',
      'Observability',
    ],
  },
];

export const achievements = [
  {
    title: 'Scaler x Wispr Flow: India Runs on Voice',
    detail: 'Selected for the finale with BoloDesk.',
    meta: 'Finale selection',
  },
  {
    title: 'Smart India Hackathon',
    detail: 'Campus Finalist, Ministry of Education Innovation Cell.',
    meta: 'Top 60 / 1,000+ teams',
  },
  {
    title: "DevsHouse'24 National Hackathon",
    detail: 'Google Developer Student Club, VIT Chennai (FiNexus).',
    meta: 'Top 25 / 500+ teams',
  },
];

export const certifications = [
  {
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    code: 'AI-102',
  },
  {
    title: 'Machine Learning Specialization',
    code: 'Stanford University / DeepLearning.AI',
  },
];
