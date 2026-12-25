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
  slug: string;
  title: string;
  kind: 'Professional work' | 'Personal project';
  /** One sentence: the problem and what changed. */
  summary: string;
  role: string;
  /** One approved fact, with its scope in proofNote. */
  proof?: string;
  proofNote?: string;
  note: string;
};

export type Service = {
  title: string;
  problem: string;
  deliverable: string;
  /** Slugs from workEntries. */
  work: string[];
  links?: { label: string; href: string }[];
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
  headline: 'I build AI-powered tools and full-stack products.',
  intro:
    'I have spent 4+ years building enterprise web products, developer tools and AI applications with React, Next.js, TypeScript, NestJS, PostgreSQL and Python.',
  offer:
    'helping teams automate manual workflows, build reliable AI applications, and ship complex web products.',
  resumeUrl: '/api/resume',
  email: 'pranayyadav08@gmail.com',
  availability: '',
};

export const siteUrl = 'https://pranayyadav.vercel.app';

export const enquiryUrl = `mailto:${profile.email}?subject=Project%20enquiry`;

/**
 * Public card text, in display order. The home page shows the first three.
 * An entry links to a page once content/case-studies has a published file with the same slug.
 */
export const workEntries: WorkEntry[] = [
  {
    slug: 'client-onboarding-automation',
    title: 'Automated client onboarding',
    kind: 'Professional work',
    summary:
      'Setting up each client meant repeating the same configuration by hand. A file-driven tool now checks the data, configures the client in bulk, and retries only what failed.',
    role: 'I built the tool',
    note: 'The operator always sees every failed row. Nothing is skipped quietly.',
  },
  {
    slug: 'ai-software-factory',
    title: 'Human-supervised AI software delivery',
    kind: 'Professional work',
    summary:
      'A coding agent left alone makes decisions nobody agreed to. This workflow splits planning, testing, implementation and review between specialised agents, and a developer approves the key decisions.',
    role: 'I designed and built the workflow',
    note: 'Tests are approved before code is written, and agents are told not to edit them afterwards.',
  },
  {
    slug: 'synaptic',
    title: 'Synaptic, an AI assistant for programming questions',
    kind: 'Personal project',
    summary:
      'Search was usually finding the right Stack Overflow post, and ranking was losing it. In my tests, a new ranking model fixed most of those misses.',
    role: 'I designed and built it',
    proof: 'The code and decision log are public',
    proofNote:
      'You can read why I chose each approach, what I rejected, and where I was wrong.',
    note: 'Error names are the classic case. A search by meaning blurs them, and a keyword search does not.',
  },
  {
    slug: 'enterprise-data-platform',
    title: 'Safe publishing for shared enterprise data',
    kind: 'Professional work',
    summary:
      'Several applications read the same data, so one careless edit travels a long way. Edits now stay in checked drafts until someone publishes them, with earlier versions kept.',
    role: 'I built core features of the interface and the API',
    note: 'When two people edit at once, the interface and the API both have to recognise the conflict.',
  },
  {
    slug: 'rag-budget-forecasting',
    title: 'Evidence-backed budget recommendations',
    kind: 'Professional work',
    summary:
      'Planners need to know where a suggested budget comes from. This tool finds comparable past plans and explains each suggestion with its sources.',
    role: 'I designed and built the retrieval and explanation part',
    note: 'The figures come from an analytics model. The language model only explains them.',
  },
];

export const services: Service[] = [
  {
    title: 'Workflow automation',
    problem: 'Your team repeats the same setup, checking or data entry by hand.',
    deliverable:
      'A tool that checks its input, does the repeated work in bulk, and shows exactly what failed so it can be tried again.',
    work: ['client-onboarding-automation'],
  },
  {
    title: 'AI and retrieval systems',
    problem: 'You want AI in your product, but you need to see where its answers come from.',
    deliverable:
      'An assistant or feature that searches your own content, cites its sources, and comes with tests that show how well the search works.',
    work: ['synaptic', 'rag-budget-forecasting'],
  },
  {
    title: 'Full-stack product development',
    problem: 'A new feature touches the interface, the API and the data, and the product already has users.',
    deliverable: 'The finished feature across all three, with tests and a safe path to release.',
    work: ['enterprise-data-platform', 'ai-software-factory'],
  },
  {
    title: 'Performance and modernisation',
    problem: 'Your interface slows down on real data, or old code makes every change risky.',
    deliverable:
      'A diagnosis of what is slow, then fixes in small steps that do not disturb the people using it.',
    work: [],
    links: [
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

/** LinkedIn posts in reading order. The page numbers them, so add new parts at the end. */
export const synapticPosts: Pick<PublishedArticle, 'title' | 'url' | 'publishedAt'>[] = [
  {
    title: 'Building the ingestion pipeline',
    url: 'https://www.linkedin.com/posts/pranayyadav02_github-gh0sty02synaptic-share-7459652713945972737-HIZz/',
    publishedAt: '2026-05-11',
  },
  {
    title: 'What went wrong while embedding and storing the data',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-rag-buildinginpublic-share-7459660619319918592-aCTe/',
    publishedAt: '2026-05-13',
  },
  {
    title: 'The retrieval layer, and avoiding near-identical results',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-rag-buildinginpublic-share-7461370886198267904-Ah08/',
    publishedAt: '2026-05-17',
  },
  {
    title: 'The API layer and the chat interface',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-rag-buildinginpublic-share-7461470731973877760-OyaQ/',
    publishedAt: '2026-05-20',
  },
  {
    title: 'Sharing state between steps of a conversation',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7463496455522152448-zJ3M/',
    publishedAt: '2026-05-24',
  },
  {
    title: 'Fixing retrieval and adding a triage agent',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7463496379060011010-wH7z/',
    publishedAt: '2026-05-27',
  },
  {
    title: 'Short-term and long-term memory',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7465697736617754624-N8gk/',
    publishedAt: '2026-05-31',
  },
  {
    title: 'What happens between a question and its answer',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7465697804754104321-oJby/',
    publishedAt: '2026-06-03',
  },
  {
    title: 'The memory agent and the orchestrator',
    url: 'https://www.linkedin.com/posts/pranayyadav02_github-gh0sty02synaptic-share-7465697608389308416-cB0p/',
    publishedAt: '2026-06-08',
  },
  {
    title: 'Making follow-up questions work',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7469300865657479168-NcoJ/',
    publishedAt: '2026-06-12',
  },
  {
    title: 'Deciding what fits in the context window',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-langgraph-rag-share-7475266827728883712-0fgS/',
    publishedAt: '2026-06-24',
  },
  {
    title: 'Searching with a made-up answer (HyDE)',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-rag-hyde-share-7487603903815925760-bHgu/',
    publishedAt: '2026-07-28',
  },
  {
    title: 'Measuring answers with RAGAS',
    url: 'https://www.linkedin.com/posts/pranayyadav02_aiengineering-rag-ragas-share-7487604464795856896-7D56/',
    publishedAt: '2026-07-31',
  },
  {
    title: 'Adding keyword search for exact matches',
    url: 'https://www.linkedin.com/posts/pranayyadav02_rag-informationretrieval-aiengineering-share-7490510937578192897-iW0S/',
    publishedAt: '2026-08-05',
  },
  {
    title: 'Combining two rankings with different scores',
    url: 'https://www.linkedin.com/posts/pranayyadav02_rag-hybridsearch-aiengineering-share-7490511663864066048-3DsW/',
    publishedAt: '2026-08-07',
  },
  {
    title: 'Two problems that quietly broke hybrid search',
    url: 'https://www.linkedin.com/posts/pranayyadav02_rag-aiengineering-debugging-share-7490512458625986560-SpJ_/',
    publishedAt: '2026-08-10',
  },
  {
    title: "My test said the search was fine. It wasn't",
    url: 'https://www.linkedin.com/posts/pranayyadav02_rag-postgres-evals-ugcPost-7536379247158980608-8EUz/',
    publishedAt: '2026-12-09',
  },
  {
    title: 'The answer was found and still never arrived',
    url: 'https://www.linkedin.com/posts/pranayyadav02_rag-llm-buildinginpublic-share-7536850559425802240-C6BI/',
    publishedAt: '2026-12-11',
  },
  {
    title: 'A bigger safety test for the guardrails',
    url: 'https://www.linkedin.com/posts/pranayyadav02_llmsecurity-rag-buildinginpublic-share-7542168697281581056-bnzt/',
    publishedAt: '2026-12-25',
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
