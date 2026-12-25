export type CaseStudyStep = { name: string; text: string; note?: string };

export type CaseStudySection = {
  heading: string;
  paragraphs?: string[];
  /** Ordered stages. Shown as a diagram, then explained one by one. */
  steps?: CaseStudyStep[];
  points?: { title: string; text: string }[];
};

export type CaseStudy = {
  /** Must match the id of an entry in workEntries. */
  slug: string;
  title: string;
  /** Search and social description. */
  description: string;
  lead: string;
  status: string;
  link?: { label: string; href: string };
  sections: CaseStudySection[];
};

/**
 * Published case studies only. This repository is public, so keep drafts and private evidence out of it.
 * After adding one, add its URL to public/sitemap.xml.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'synaptic',
    title: 'Synaptic',
    description:
      'How Synaptic, a local-first multi-agent assistant, searches, reranks and traces its answers to programming questions.',
    lead: 'A local-first, multi-agent assistant that answers programming questions from a Stack Overflow knowledge base and remembers earlier sessions.',
    status: 'Personal project, open source. In active development.',
    link: {
      label: 'Read the code on GitHub',
      href: 'https://github.com/gh0sty02/synaptic',
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A language model on its own will answer confidently without evidence, and it forgets you when the session ends. Synaptic looks for answers people have already accepted, shows the model that evidence, and stores what matters from the conversation.',
        ],
      },
      {
        heading: 'How it works',
        steps: [
          { name: 'Guard', text: 'A classifier checks the question before any agent sees it. If the check fails, the request stops.' },
          { name: 'Triage', text: 'A routing agent decides whether the question needs search, memory, or both.' },
          {
            name: 'Search',
            text: 'Vector search and BM25 keyword search each return candidates from the knowledge base.',
            note: 'BM25 is a long-established way to score keyword matches.',
          },
          {
            name: 'Rerank',
            text: 'A cross-encoder reads each candidate against the question and keeps the strongest.',
            note: 'Slower than the first search, so it only ever sees a short list.',
          },
          { name: 'Answer', text: 'The model writes from that evidence and streams its answer back to the page.' },
          { name: 'Trace', text: 'Every step is recorded, so a poor answer can be followed back to its cause.' },
        ],
      },
      {
        heading: 'Decisions',
        points: [
          {
            title: 'Search twice, then choose',
            text: 'Vector search finds passages that mean the same thing. Keyword search catches exact terms such as error names. Synaptic merges both sets and lets a reranker decide.',
          },
          {
            title: 'One model, several roles',
            text: 'The agents share one model endpoint and differ in instructions and tool access. Changing the model is a configuration change.',
          },
          {
            title: 'Index answers, not questions',
            text: 'Each document holds the title, the question, and its accepted or best answer, so a match always carries something useful.',
          },
        ],
      },
      {
        heading: 'What is unfinished',
        paragraphs: [
          'You cannot yet list or resume past conversations. The interface for it exists, but it still reads sample data.',
        ],
      },
    ],
  },
];
