import { ArticleList } from '@/components/portfolio/ArticleList';
import { Seo } from '@/components/portfolio/Seo';
import { WorkLog } from '@/components/portfolio/WorkLog';
import {
  enquiryUrl,
  experienceRecords,
  profile,
  services,
  siteUrl,
  workEntries,
} from '@/data/portfolio';
import type { NextPage } from 'next';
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

const Home: NextPage = () => {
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
        <p>I&apos;m Pranay, a senior full-stack and AI engineer. {profile.intro}</p>
        <p>{profile.offer}</p>
        <p className="link-row">
          <a href={enquiryUrl}>Discuss a project</a>
          <a href="#work">Explore selected work</a>
        </p>
      </div>

      <div className="sheet">
        <h2 id="work">Work, by the decisions behind it</h2>
        <WorkLog entries={workEntries} showKind />
        <p>
          I also built{' '}
          <a href="https://devkit-studio.vercel.app" rel="noreferrer" target="_blank">
            Devkit
          </a>
          : interview preparation with step-by-step algorithm visualisations and a bank of real
          questions. <Link href="/work">See all work</Link>
        </p>

        <h2>Writing</h2>
        <ArticleList limit={3} />

        <h2>What I can help with</h2>
        <ul className="list">
          {services.map((service) => (
            <li key={service.title}>
              <strong>{service.title}.</strong> {service.summary}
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
};

export default Home;
