import fs from 'node:fs';
import path from 'node:path';
import { type WorkEntry, workEntries } from 'data/portfolio';
import { marked, type Token, type Tokens } from 'marked';
import { parse } from 'yaml';

/** Server only. Import it from getStaticProps and getStaticPaths, never from a component. */

export type Diagram = { caption: string } & (
  | { type: 'flow'; steps: { title: string; text?: string; gate?: string; exit?: string }[] }
  | { type: 'compare'; sides: { title: string; items: string[]; result: string }[] }
  | { type: 'lanes'; lanes: { title: string; items: string[] }[]; end: string[] }
  | { type: 'sequence'; actors: string[]; events: { actor: string; text: string; blocked?: boolean }[] }
  | { type: 'bars'; max: number; bars: { label: string; value: number; text: string; strong?: boolean }[] }
);

export type Block =
  | { kind: 'html'; html: string }
  | { kind: 'note'; text: string }
  | { kind: 'diagram'; diagram: Diagram };

/** Frontmatter may also override title, summary and proof, so cards and page headers stay in step. */
type Frontmatter = Partial<Pick<WorkEntry, 'title' | 'summary' | 'proof' | 'proofNote'>> & {
  slug: string;
  draft: boolean;
  description: string;
  context: string;
  role: string;
  status: string;
  links?: { label: string; href: string }[];
};

export type Work = WorkEntry & { href: string | null };
export type CaseStudy = Omit<Frontmatter, 'title' | 'summary'> & { blocks: Block[]; work: Work };

const root = path.join(process.cwd(), 'content');
const showDrafts = process.env.CASE_STUDY_DRAFTS === '1';
const diagramTypes = ['flow', 'compare', 'lanes', 'sequence', 'bars'];

function readFolder(folder: string) {
  const directory = path.join(root, folder);
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const file = path.join(folder, name);
      const match = /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/.exec(
        fs.readFileSync(path.join(root, file), 'utf8')
      );
      if (!match) throw new Error(`${file}: frontmatter is missing.`);

      const meta: Frontmatter = parse(match[1]);
      for (const key of ['slug', 'description', 'context', 'role', 'status'] as const) {
        if (!meta[key]) throw new Error(`${file}: "${key}" is missing.`);
      }
      if (typeof meta.draft !== 'boolean') throw new Error(`${file}: "draft" must be true or false.`);
      if (!workEntries.some((entry) => entry.slug === meta.slug)) {
        throw new Error(`${file}: no entry in workEntries has the slug "${meta.slug}".`);
      }
      return { body: match[2], file, meta };
    });
}

function readVisible() {
  const published = readFolder('case-studies').filter(({ meta }) => !meta.draft);
  const sitemap = fs.readFileSync(path.join(process.cwd(), 'public/sitemap.xml'), 'utf8');
  for (const { file, meta } of published) {
    if (!sitemap.includes(`/work/${meta.slug}<`)) {
      throw new Error(`${file}: /work/${meta.slug} is missing from public/sitemap.xml.`);
    }
  }

  const drafts = showDrafts ? readFolder('drafts') : [];
  const visible = new Map(published.concat(drafts).map((study) => [study.meta.slug, study]));
  if (visible.size < new Set(published).size) throw new Error('Two case studies share a slug.');
  return visible;
}

function toBlocks(body: string, file: string): Block[] {
  const blocks: Block[] = [];
  let prose: Token[] = [];
  const flush = () => {
    if (prose.length) {
      const html = marked
        .parser(prose)
        .replaceAll('<table>', '<div aria-label="Table" class="table" role="region" tabindex="0"><table>')
        .replaceAll('</table>', '</table></div>');
      blocks.push({ html, kind: 'html' });
    }
    prose = [];
  };

  for (const token of marked.lexer(body)) {
    const { lang, text } = token as Tokens.Code;
    if (token.type === 'code' && lang === 'note') {
      flush();
      blocks.push({ kind: 'note', text });
    } else if (token.type === 'code' && lang === 'diagram') {
      const diagram: Diagram = parse(text);
      if (!diagramTypes.includes(diagram.type) || !diagram.caption) {
        throw new Error(`${file}: a diagram needs a known type and a caption.`);
      }
      flush();
      blocks.push({ diagram, kind: 'diagram' });
    } else if (token.type === 'heading' && (token as Tokens.Heading).depth === 1) {
      // The page already shows the title.
    } else {
      prose.push(token);
    }
  }
  flush();
  return blocks;
}

/** Every work entry. `href` is null until its case study can be shown. */
export function getWork(): Work[] {
  const visible = readVisible();

  return workEntries.map((entry) => {
    const meta = visible.get(entry.slug)?.meta;
    return {
      ...entry,
      ...(meta?.title && { title: meta.title }),
      ...(meta?.summary && { summary: meta.summary }),
      ...(meta?.proof && { proof: meta.proof }),
      ...(meta?.proofNote && { proofNote: meta.proofNote }),
      href: meta ? `/work/${entry.slug}` : null,
    };
  });
}

export function getCaseStudySlugs() {
  return Array.from(readVisible().keys());
}

export function getCaseStudy(slug: string): { next: Work | null; study: CaseStudy } | null {
  const source = readVisible().get(slug);
  if (!source) return null;

  const readable = getWork().filter((work) => work.href);
  const index = readable.findIndex((work) => work.slug === slug);
  const { context, description, draft, links = [], role, status } = source.meta;

  return {
    next: readable.length > 1 ? readable[(index + 1) % readable.length] : null,
    study: {
      blocks: toBlocks(source.body, source.file),
      context,
      description,
      draft,
      links,
      role,
      slug,
      status,
      work: readable[index],
    },
  };
}
