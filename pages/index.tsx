import { ArticleList } from '@/components/portfolio/ArticleList';
import { Seo } from '@/components/portfolio/Seo';
import { WorkList } from '@/components/portfolio/WorkList';
import {
  experienceRecords,
  profile,
  services,
  siteUrl,
} from '@/data/portfolio';
import { getWork, type Work } from '@/lib/case-studies';
import type { GetStaticProps } from 'next';
import Link from 'next/link';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  jobTitle: 'Senior Software Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Dentsu',
  },
  sameAs: [
    'https://github.com/gh0sty02',
    'https://www.linkedin.com/in/pranayyadav02/',
    'https://pranayyadav.hashnode.dev/',
  ],
};

type HomeProps = { work: Work[] };

export const getStaticProps: GetStaticProps<HomeProps> = () => ({
  props: { work: getWork().slice(0, 3) },
});

export default function Home({ work }: HomeProps) {
  return (
    <>
      <Seo
        description="Pranay Yadav is a senior full-stack and AI engineer who builds web products, AI systems and automation for startups and software agencies."
        title="Senior full-stack and AI engineer"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        type="application/ld+json"
      />

      <div className="sheet intro">
        <h1>{profile.headline}</h1>
        <p>
          I&apos;m {profile.name}, a senior software engineer {profile.offer}
        </p>
        <p className="link-row">
          <Link className="button" href="/contact">
            Discuss a project
          </Link>
          <a href="#work">See selected work</a>
        </p>
      </div>

      <div className="sheet">
        <h2 id="work">Selected work</h2>
        <WorkList work={work} />
        <p className="more">
          <Link href="/work">See all work</Link>
        </p>

        <h2>Writing</h2>
        <ArticleList limit={3} />

        <h2>What I can help with</h2>
        <ul className="list">
          {services.map((service) => (
            <li key={service.title}>
              <strong>{service.title}.</strong> {service.problem}
            </li>
          ))}
        </ul>
        <p className="more">
          <Link href="/services">More about services</Link>
        </p>

        <h2>Experience</h2>
        <ul className="list">
          {experienceRecords.map((job) => (
            <li key={job.company}>
              <strong>
                {job.role}, {job.company}
              </strong>
              <p>
                <span className="muted">{job.period}.</span> {job.summary}
              </p>
            </li>
          ))}
        </ul>
        <p className="more">
          <Link href="/experience">More about my experience</Link>
        </p>
      </div>
    </>
  );
}
