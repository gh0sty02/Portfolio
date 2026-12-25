import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiJest,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si';

export type ProjectRecordSize = 'large' | 'small';

export type FeaturedProject = {
  name: string;
  summary: string;
  category: string;
  status: 'ready';
  size: ProjectRecordSize;
  image?: string;
  imagePosition?: 'top' | 'center';
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
};

export type InfoPanel = {
  title: string;
  body: string;
};

export type WritingLink = {
  title: string;
  platform: 'Hashnode' | 'LinkedIn';
  url?: string;
  body: string;
  meta: string;
};

export type PublishedArticle = {
  title: string;
  summary: string;
  platform: 'Hashnode' | 'LinkedIn';
  url: string;
  /** ISO date of the original post. Pages sort by it. */
  publishedAt: string;
};

export type WorkEntry = {
  id: string;
  title: string;
  kind: 'Professional work' | 'Personal project';
  problem: string;
  decision: string;
  note: string;
};

export type Service = {
  title: string;
  summary: string;
  example: string;
  related: { label: string; href: string }[];
};

export type ContactLink = {
  label: string;
  detail: string;
  href?: string;
};

export type ExperienceRecord = {
  number: string;
  chapter: string;
  company: string;
  role: string;
  period: string;
  title: string;
  scope: string;
  summary: string;
  highlights: string[];
};

export type SkillCategory = {
  title: string;
  note?: string;
  icon: IconType;
  featured: string[];
  all: string[];
};

export const profile = {
  name: 'Pranay Yadav',
  role: 'Senior full-stack and AI engineer',
  focus: 'React / TypeScript / Next.js / GraphQL',
  location: 'Pune, India',
  headline:
    'I build reliable software, AI systems, and better ways for engineering teams to ship.',
  intro:
    'I have spent 4+ years building enterprise web products, developer tools and AI applications with React, Next.js, TypeScript, NestJS, PostgreSQL and Python.',
  offer:
    'I help startups and software agencies deliver complex features, automate manual work, and add AI to existing products responsibly.',
  resumeUrl: '/api/resume',
  email: 'pranayyadav08@gmail.com',
  availability: '',
};

export const siteUrl = 'https://pranayyadav.vercel.app';

export const enquiryUrl = `mailto:${profile.email}?subject=Project%20enquiry`;

/** An entry links to its page once a case study with the same slug exists in data/case-studies.ts. */
export const workEntries: WorkEntry[] = [
  {
    id: 'ai-software-delivery',
    title: 'Human-supervised AI software delivery',
    kind: 'Professional work',
    problem:
      'An agent told to "build this ticket" makes decisions that nobody has agreed to.',
    decision:
      'Split the work between specialised roles, and stop for a person at the plan, the tests and the fixes.',
    note: 'Tests are approved before code is written, and agents are told not to edit them afterwards.',
  },
  {
    id: 'client-onboarding',
    title: 'Client onboarding automation',
    kind: 'Professional work',
    problem:
      'Setting up each client meant repeating the same configuration by hand.',
    decision:
      'Check the whole file first, run it in batches, and retry only the rows that failed.',
    note: 'The operator always sees every failed row. Nothing is skipped quietly.',
  },
  {
    id: 'enterprise-data-platform',
    title: 'Governed enterprise data platform',
    kind: 'Professional work',
    problem:
      'Several applications read the same data, so one careless edit travels a long way.',
    decision:
      'Hold edits as validated drafts. Publish them as versions, with a history of who changed what.',
    note: 'When two people edit at once, the interface and the API both have to recognise the conflict.',
  },
  {
    id: 'synaptic',
    title: 'Synaptic',
    kind: 'Personal project',
    problem:
      'A single search method misses good answers. Meaning and exact wording are different things.',
    decision:
      'Run vector and keyword search together, then let a reranker choose between the results.',
    note: 'Error names are the classic case. A vector search blurs them, and a keyword search does not.',
  },
];

export const services: Service[] = [
  {
    title: 'Full-stack product development',
    summary:
      'New features, dashboards, APIs and integrations for products that already have users.',
    example:
      'Add a new module to a SaaS product, from the interface to the API and the data behind it.',
    related: [
      { label: 'Governed enterprise data platform', href: '/work#enterprise-data-platform' },
    ],
  },
  {
    title: 'AI and retrieval systems',
    summary:
      'Search-grounded assistants, multi-agent workflows, and the evaluation that keeps them honest.',
    example:
      'Let people ask questions of your documents, and show them where each answer came from.',
    related: [
      { label: 'Synaptic', href: '/work/synaptic' },
      { label: 'Human-supervised AI software delivery', href: '/work#ai-software-delivery' },
    ],
  },
  {
    title: 'Workflow automation',
    summary:
      'Reliable tools in place of repeated data entry, checking, setup and reporting.',
    example:
      'Replace a manual setup checklist with a tool that checks its input and can recover from a failed step.',
    related: [{ label: 'Client onboarding automation', href: '/work#client-onboarding' }],
  },
  {
    title: 'Performance and modernisation',
    summary:
      'Faster data-heavy interfaces, and legacy code moved forward without disturbing its users.',
    example:
      'Find out why a page freezes on large files, then move the heavy work off the main thread.',
    related: [
      { label: 'Experience at Netskope', href: '/experience#netskope' },
      {
        label: 'My article on Web Workers',
        href: 'https://pranayyadav.hashnode.dev/javascript-is-single-threaded-until-it-isnt',
      },
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Devkit',
    summary:
      'An interactive platform for mastering algorithms and acing technical interviews. Step-by-step visualisations across 10+ algorithm patterns, paired with a curated bank of real interview questions and answers.',
    category: 'Interview prep platform',
    status: 'ready',
    size: 'large',
    image: '/devkit.png',
    liveUrl: 'https://devkit-studio.vercel.app',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Synaptic',
    summary:
      'A multi-agent AI assistant with RAG, memory engineering, and full observability. Built on FastAPI, LangGraph, Unsloth-served Gemma 4, pgvector, and Redis, answering questions grounded in indexed knowledge bases while keeping memory across sessions.',
    category: 'Multi-agent AI / RAG',
    status: 'ready',
    size: 'small',
    image: '/synaptic-preview.svg',
    githubUrl: 'https://github.com/gh0sty02/synaptic',
    tags: ['FastAPI', 'LangGraph', 'RAG'],
  },
  {
    name: 'Flowify',
    summary:
      'A Trello-inspired project management app built with Next.js, Shadcn UI, Tailwind, Prisma, Stripe, and MySQL for board-based workflows.',
    category: 'Workflow',
    status: 'ready',
    size: 'large',
    image: '/flowify.png',
    liveUrl: 'https://flowify.vercel.app',
    githubUrl: 'https://github.com/gh0sty02/Flowify',
    tags: ['Next.js', 'Prisma', 'Stripe'],
  },
  {
    name: 'ConverseX',
    summary:
      'A Discord-style collaboration app with SSR, Socket.IO messaging, Prisma-backed persistence, Clerk auth, infinite scroll, Zustand state, and LiveKit WebRTC audio/video.',
    category: 'Realtime UX',
    status: 'ready',
    size: 'small',
    image: '/conversex.png',
    liveUrl: 'https://conversex.onrender.com/',
    githubUrl: 'https://github.com/gh0sty02/ConverseX',
    tags: ['Next.js', 'Socket.IO', 'LiveKit'],
  },
  {
    name: 'Stonkify',
    summary:
      'An e-commerce application built with TypeScript, Next.js, MongoDB, Express, NextAuth, and RTK Query, with a data-heavy product browsing flow.',
    category: 'Commerce / Data UI',
    status: 'ready',
    size: 'large',
    image: '/stonkify.jpg',
    imagePosition: 'center',
    githubUrl: 'https://github.com/gh0sty02/Stonkify',
    tags: ['Next.js', 'MongoDB', 'RTK Query'],
  },
  {
    name: 'Natours',
    summary:
      'A tour booking app built with React, Node.js, Express, MongoDB, and Mongoose, with a protected REST API serving tours, users, and reviews, plus account features like profile image upload and instant editing.',
    category: 'Booking platform',
    status: 'ready',
    size: 'small',
    image: '/natours.png',
    githubUrl: 'https://github.com/gh0sty02/natourss',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
];

export const infoPanels: InfoPanel[] = [
  {
    title: 'About',
    body: 'I work across product UI, backend contracts, and automation. Recent work includes self-serve validation systems, GraphQL migrations, web performance improvements, and AI-assisted development workflows.',
  },
  {
    title: 'Delivery',
    body: 'I have led small engineering teams, preserved backward compatibility in mature codebases, shipped under SLA pressure, and built test practices around Jest, React Testing Library, Playwright, and TDD.',
  },
  {
    title: 'Principles',
    body: 'Keep interfaces clear, make data contracts explicit, test the risky paths, and leave systems easier to operate than they were before.',
  },
];

export const experienceRecords: ExperienceRecord[] = [
  {
    number: '01',
    chapter: 'Product delivery',
    company: 'Dentsu',
    role: 'Senior Software Engineer',
    period: 'August 2024 to present',
    title: 'Building products and better ways to build them',
    scope: 'Dentsu',
    summary:
      'Enterprise data tools, workflow automation and AI engineering, across the interface and the services behind it.',
    highlights: [
      'Designed a workflow in which specialised AI agents plan, test, build and review, and a person approves each important step.',
      'Built features of a governed data platform across its React interface and NestJS GraphQL API: validated drafts, versioned publishing, CSV import and change history.',
      'Architected a production RAG-based budget recommendation system that combines historical planning data with hybrid retrieval and evidence-grounded reasoning.',
      'Automated repetitive client setup with checked input, batched runs, and retries for only the rows that fail.',
      'Repaired a mismatch between the interface and the API that stopped edit conflicts from being detected.',
      'Led three engineers in moving frontend clients to GraphQL, and improved how those clients cache data with Apollo.',
    ],
  },
  {
    number: '02',
    chapter: 'Interfaces for complex work',
    company: 'Netskope',
    role: 'Frontend Developer',
    period: 'June 2022 to July 2024',
    title: 'Making complex data easier to use',
    scope: 'Netskope',
    summary:
      'Security dashboards, a support portal, and browser tools for processing very large files.',
    highlights: [
      'Built data-heavy security dashboards with React, TypeScript and D3.',
      'Designed a mobile-first support portal for troubleshooting, with accessibility in mind.',
      'Built a HAR file sanitiser that uses Web Workers, so very large files do not block the interface.',
      'Modernised a legacy jQuery application with ES6+, CSS3, Webpack and ESLint.',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: SiTypescript,
    featured: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    all: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Interface',
    icon: SiReact,
    featured: ['React', 'Next.js', 'D3', 'Tailwind CSS'],
    all: [
      'React',
      'Next.js',
      'D3',
      'Tailwind CSS',
      'Redux Toolkit',
      'Zustand',
      'React Query',
      'WCAG',
      'SSR',
    ],
  },
  {
    title: 'Backend',
    icon: SiNodedotjs,
    featured: ['Node.js', 'NestJS', 'GraphQL', 'Prisma'],
    all: [
      'Node.js',
      'NestJS',
      'CQRS',
      'GraphQL',
      'Apollo',
      'REST',
      'WebSocket',
      'Prisma',
      'PostgreSQL',
      'MongoDB',
      'Redis',
    ],
  },
  {
    title: 'Quality',
    icon: SiJest,
    featured: ['Jest', 'React Testing Library', 'Playwright', 'TDD'],
    all: [
      'Jest',
      'React Testing Library',
      'Playwright',
      'TDD',
      'Peer review',
      'Regression testing',
    ],
  },
  {
    title: 'Tooling and learning',
    icon: SiDocker,
    featured: ['Docker', 'GitHub Actions', 'Web Workers', 'CI/CD'],
    all: [
      'Docker',
      'GitHub Actions',
      'CI/CD',
      'Webpack',
      'Web Workers',
      'WebRTC',
      'AI agents',
      'RAG',
      'LangGraph',
      'OpenAI SDK',
    ],
  },
];

export const writingLinks: WritingLink[] = [
  {
    title: 'Hashnode',
    platform: 'Hashnode',
    url: 'https://pranayyadav.hashnode.dev/',
    meta: 'Technical articles',
    body: 'Longer engineering notes on the systems, trade-offs, and implementation details behind the work.',
  },
  {
    title: 'LinkedIn',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pranayyadav02/',
    meta: 'Build in public',
    body: 'A running series on building Synaptic, plus practical lessons from product engineering work.',
  },
];

/** Published posts only. Add an article or a LinkedIn build log here with its exact URL and date. */
export const publishedArticles: PublishedArticle[] = [
  {
    title: "JavaScript Is Single-Threaded (Until It Isn't)",
    summary:
      'How Web Workers keep a page responsive while it processes very large files, and what they cost.',
    platform: 'Hashnode',
    url: 'https://pranayyadav.hashnode.dev/javascript-is-single-threaded-until-it-isnt',
    publishedAt: '2026-01-07',
  },
  {
    title: 'Algorithms Are Stalking You (and You Probably Like It)',
    summary:
      'Finding circular formulas in a spreadsheet, and the algorithms hiding in ordinary days.',
    platform: 'Hashnode',
    url: 'https://pranayyadav.hashnode.dev/algorithms-are-stalking-you-and-you-probably-like-it',
    publishedAt: '2025-10-01',
  },
];

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    detail: profile.email,
    href: profile.email ? `mailto:${profile.email}` : undefined,
  },
  {
    label: 'GitHub',
    detail: 'gh0sty02',
    href: 'https://github.com/gh0sty02',
  },
  {
    label: 'LinkedIn',
    detail: 'profile',
    href: 'https://www.linkedin.com/in/pranayyadav02/',
  },
  {
    label: 'Résumé',
    detail: 'PDF',
    href: profile.resumeUrl,
  },
  {
    label: 'Hashnode',
    detail: 'writing',
    href: 'https://pranayyadav.hashnode.dev/',
  },
];
