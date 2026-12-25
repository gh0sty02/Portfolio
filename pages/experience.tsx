import { Seo } from '@/components/portfolio/Seo';
import { experienceRecords, profile } from '@/data/portfolio';
import Link from 'next/link';

export default function ExperiencePage() {
  return (
    <>
      <Seo
        description="Pranay Yadav's experience building product software, internal tools and engineering workflows at Dentsu and Netskope."
        path="/experience"
        title="Experience"
      />

      <div className="sheet intro">
        <h1>Work that makes complicated systems easier to use</h1>
        <p>
          I work on the software people see, the services behind it, and the everyday tools that
          help a team ship with less friction.
        </p>
        <p className="link-row">
          <a href={profile.resumeUrl} rel="noreferrer" target="_blank">
            Read my résumé (PDF)
          </a>
          <Link href="/work">See the work in detail</Link>
        </p>
      </div>

      <div className="sheet">
        {experienceRecords.map((job) => (
          <section id={job.company.toLowerCase()} key={job.company}>
            <h2 className="job">
              {job.role}, {job.company}
            </h2>
            <p>
              <span className="muted">{job.period}.</span> {job.summary}
            </p>
            <ul className="bullets">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
