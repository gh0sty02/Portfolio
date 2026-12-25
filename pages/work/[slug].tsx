import { DiagramFigure } from '@/components/portfolio/DiagramFigure';
import { MarginNote } from '@/components/portfolio/MarginNote';
import { Seo } from '@/components/portfolio/Seo';
import {
  type CaseStudy,
  getCaseStudy,
  getCaseStudySlugs,
  type Work,
} from '@/lib/case-studies';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';

type CaseStudyPageProps = { next: Work | null; study: CaseStudy };

export const getStaticPaths: GetStaticPaths = () => ({
  fallback: false,
  paths: getCaseStudySlugs().map((slug) => ({ params: { slug } })),
});

export const getStaticProps: GetStaticProps<CaseStudyPageProps> = ({ params }) => {
  const result = getCaseStudy(String(params?.slug));
  return result ? { props: JSON.parse(JSON.stringify(result)) } : { notFound: true };
};

export default function CaseStudyPage({ next, study }: CaseStudyPageProps) {
  const { work } = study;

  return (
    <>
      <Seo
        description={study.description}
        noindex={study.draft}
        path={`/work/${study.slug}`}
        title={work.title}
      />

      <div className="sheet intro">
        {study.draft ? <p className="draft">Draft for review. Not published.</p> : null}
        <h1>{work.title}</h1>
        <p className="lead">{work.summary}</p>
        {work.proof ? (
          <p className="proof">
            <strong>{work.proof}.</strong> {work.proofNote}
          </p>
        ) : null}
        <dl className="facts">
          <dt>Context</dt>
          <dd>{study.context}</dd>
          <dt>Role</dt>
          <dd>{study.role}</dd>
          <dt>Status</dt>
          <dd>{study.status}</dd>
          {study.links?.length ? (
            <>
              <dt>Links</dt>
              {study.links.map((link) => (
                <dd key={link.href}>
                  <a href={link.href} rel="noreferrer" target="_blank">
                    {link.label}
                  </a>
                </dd>
              ))}
            </>
          ) : null}
        </dl>
      </div>

      <div className="sheet case">
        {study.blocks.map((block, index) => {
          if (block.kind === 'diagram') return <DiagramFigure diagram={block.diagram} key={index} />;
          if (block.kind === 'note') {
            return (
              <div className="note-anchor" key={index}>
                <MarginNote>{block.text}</MarginNote>
              </div>
            );
          }
          return <div className="prose" dangerouslySetInnerHTML={{ __html: block.html }} key={index} />;
        })}

        <nav aria-label="More work" className="case-nav">
          {next?.href ? (
            <p>
              Next: <Link href={next.href}>{next.title}</Link>
            </p>
          ) : null}
          <p>
            <Link href="/work">See all work</Link>
          </p>
        </nav>
      </div>
    </>
  );
}
