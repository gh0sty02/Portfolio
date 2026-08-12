import { experienceRecords } from 'data/portfolio';
import Head from 'next/head';

const ExperiencePage = () => {
  return (
    <>
      <Head>
        <title>Pranay Yadav | Experience</title>
        <meta
          name="description"
          content="Pranay Yadav's experience building product software, useful internal tools, and faster engineering workflows."
        />
      </Head>

      <section
        aria-labelledby="experience-title"
        className="page-intro"
        data-od-id="experience-hero"
      >
        <p className="eyebrow" data-od-id="experience-eyebrow">
          Experience
        </p>
        <h1 className="page-title" data-od-id="experience-title" id="experience-title">
          Work that makes complicated systems easier to use.
        </h1>
        <p className="page-lead" data-od-id="experience-lead">
          I work on the software people see, the services behind it, and the
          everyday tools that help a team ship with less friction.
        </p>
      </section>

      <section
        aria-label="Experience timeline"
        className="timeline"
        data-od-id="experience-timeline"
      >
        {experienceRecords.map((record) => (
          <article
            className="timeline-chapter"
            data-od-id={`experience-${record.number}`}
            key={record.number}
          >
            <div className="timeline-meta" data-od-id={`experience-${record.number}-meta`}>
              <span>{record.number}</span>
              <p>{record.chapter}</p>
              <p>
                {record.company}
                <br />
                {record.role}
                <br />
                {record.period}
              </p>
            </div>
            <div>
              <h2 data-od-id={`experience-${record.number}-title`}>{record.title}</h2>
              <p className="timeline-focus" data-od-id={`experience-${record.number}-focus`}>
                Role focus
              </p>
              <p className="timeline-summary" data-od-id={`experience-${record.number}-summary`}>
                {record.summary}
              </p>
              <ul className="timeline-list" data-od-id={`experience-${record.number}-highlights`}>
                {record.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="page-intro" data-od-id="experience-closing">
        <p className="page-lead">
          The best result is simple: people can get their work done faster, and
          the team has a safer path to the next release.
        </p>
        {/* The brief requires routed internal links. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="back-link" data-od-id="experience-work-link" href="/">
          View projects
        </a>
      </section>
    </>
  );
};

export default ExperiencePage;
