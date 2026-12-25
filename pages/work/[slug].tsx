import { MarginNote } from '@/components/portfolio/MarginNote';
import { Seo } from '@/components/portfolio/Seo';
import { type CaseStudy, caseStudies } from '@/data/case-studies';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';

type CaseStudyPageProps = { study: CaseStudy };

export const getStaticPaths: GetStaticPaths = () => ({
  fallback: false,
  paths: caseStudies.map(({ slug }) => ({ params: { slug } })),
});

export const getStaticProps: GetStaticProps<CaseStudyPageProps> = ({ params }) => {
  const study = caseStudies.find(({ slug }) => slug === params?.slug);
  return study ? { props: { study } } : { notFound: true };
};

export default function CaseStudyPage({ study }: CaseStudyPageProps) {
  return (
    <>
      <Seo description={study.description} path={`/work/${study.slug}`} title={study.title} />

      <div className="sheet intro">
        <h1>{study.title}</h1>
        <p>
          {study.lead}
          <MarginNote>{study.status}</MarginNote>
        </p>
        {study.link ? (
          <p>
            <a href={study.link.href} rel="noreferrer" target="_blank">
              {study.link.label}
            </a>
          </p>
        ) : null}
      </div>

      <div className="sheet text">
        {study.sections.map((section) => (
          <Fragment key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
            {section.steps ? (
              <>
                <div aria-hidden="true" className="figure across">
                  <ol className="flow">
                    {section.steps.map((step, index) => (
                      <li key={step.name}>
                        <span>{index + 1}</span>
                        {step.name}
                      </li>
                    ))}
                  </ol>
                </div>
                <ol className="steps">
                  {section.steps.map((step, index) => (
                    <li key={step.name}>
                      <strong>
                        {index + 1}. {step.name}.
                      </strong>{' '}
                      {step.text}
                      {step.note ? <MarginNote>{step.note}</MarginNote> : null}
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            {section.points?.map((point) => (
              <Fragment key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </Fragment>
            ))}
          </Fragment>
        ))}
        <p className="more">
          <Link href="/work">See all work</Link>
        </p>
      </div>
    </>
  );
}
