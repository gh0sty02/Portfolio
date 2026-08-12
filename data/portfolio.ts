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
  platform: 'Hashnode';
  url: string;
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
  role: 'Senior full-stack engineer',
  focus: 'React / TypeScript / Next.js / GraphQL',
  location: 'Pune, India',
  headline: 'Interfaces, systems, and practical product work.',
  intro:
    'Senior full-stack engineer building scalable, high-performance web applications across React, TypeScript, Next.js, NestJS, GraphQL, and production automation.',
  resumeUrl: '/api/resume',
  email: 'pranayyadav08@gmail.com',
  availability: '',
};

export const siteUrl = 'https://pranayyadav.vercel.app';

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Devkit',
    summary:
      'An interactive platform for mastering algorithms and acing technical interviews. Step-by-step visualizations across 10+ algorithm patterns, paired with a curated bank of real interview questions and answers.',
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
    period: 'Aug 2024 - Present',
    title: 'Building products and better ways to build them',
    scope: 'Dentsu',
    summary:
      'I build the product itself, then improve the way the team ships it. That means practical interfaces, reliable APIs, and automation that gives engineers more time for the hard parts.',
    highlights: [
      'Built an AI budget-forecasting tool that searches past client plans before generating recommendations, with the potential to reduce planning effort by 30 to 35%.',
      'Created a human-reviewed coding agent that turns Jira tickets into code and tests, reducing development time per ticket by 60%.',
      'Owned 45% of the first Data Definition Manager release across its React interface and NestJS GraphQL API, reducing onboarding time by 40% for more than 400 clients.',
      'Led a three-engineer migration to GraphQL and improved client performance by 30% through better Apollo caching.',
      'Helped connect the new product to legacy applications and resolved three critical production issues, recovering 12 hours of client downtime.',
    ],
  },
  {
    number: '02',
    chapter: 'Interfaces for complex work',
    company: 'Netskope',
    role: 'Frontend Developer',
    period: 'Jun 2022 - Jul 2024',
    title: 'Making complex data easier to use',
    scope: 'Netskope',
    summary:
      'I worked on dashboards and support tools for people who needed answers quickly. The job was to make heavy data, large files, and everyday troubleshooting feel clear and responsive.',
    highlights: [
      'Built React, TypeScript, and D3 dashboards from Figma designs, cutting diagnostic time by 50% for more than 100 users.',
      'Designed an accessible, mobile-first support portal that reduced troubleshooting time by 65% for more than 300 clients.',
      'Built a multi-threaded HAR file sanitizer with Web Workers, processing 100MB-plus files 50% faster without blocking the interface.',
      'Modernized a legacy jQuery application with CSS3, ES6+, Webpack, and ESLint, cutting bundle size by 30% and load time by 35%.',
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

export const publishedArticles: PublishedArticle[] = [
  {
    title: "JavaScript Is Single-Threaded. Until It Isn't.",
    summary:
      'A practical look at how JavaScript handles work beyond the main thread.',
    platform: 'Hashnode',
    url: 'https://pranayyadav.hashnode.dev/javascript-is-single-threaded-until-it-isnt',
  },
  {
    title: 'Algorithms Are Stalking You, and You Probably Like It.',
    summary:
      'A plain-language introduction to the patterns that quietly shape everyday software.',
    platform: 'Hashnode',
    url: 'https://pranayyadav.hashnode.dev/algorithms-are-stalking-you-and-you-probably-like-it',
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
    label: 'Resume',
    detail: 'PDF',
    href: profile.resumeUrl,
  },
  {
    label: 'Hashnode',
    detail: 'writing',
    href: 'https://pranayyadav.hashnode.dev/',
  },
];
