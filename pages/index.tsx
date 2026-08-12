import { featuredProjects } from '@/data/portfolio';
import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Work | Pranay Yadav</title>
        <meta
          name="description"
          content="Selected engineering work by Pranay Yadav."
        />
      </Head>

      <div data-od-id="work-page">
        <section className="page-intro" data-od-id="work-hero">
          <p className="eyebrow" data-od-id="work-hero-eyebrow">
            Projects
          </p>
          <h1 className="page-title" data-od-id="work-title">
            Projects, with the engineering behind them.
          </h1>
          <p className="page-lead" data-od-id="work-hero-copy">
            I build web products, the systems that support them, and practical
            tools that help teams ship with confidence.
          </p>
          <p className="current-role" data-od-id="work-current-role">
            Currently: Senior Software Engineer at Dentsu
          </p>
        </section>

        <section aria-label="Projects" data-od-id="work-projects">
          <div className="project-shelf" data-od-id="project-shelf">
            {featuredProjects.map((project, index) => {
              const href = project.liveUrl ?? project.githubUrl;

              if (!href) {
                return null;
              }

              return (
                <a
                  aria-label={`Open ${project.name} in a new tab`}
                  className="project-card"
                  data-od-id={`project-card-${project.name.toLowerCase()}`}
                  href={href}
                  key={project.name}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="project-number">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <p className="project-category">{project.category}</p>
                  <h2 data-od-id={`project-${project.name.toLowerCase()}-title`}>
                    {project.name}
                  </h2>
                  <p>{project.summary}</p>
                  <span aria-hidden="true" className="project-open">
                    View project ↗
                  </span>
                  <div className="project-image">
                    {project.image ? (
                      <Image
                        alt={`${project.name} product preview`}
                        height={540}
                        src={project.image}
                        style={{ objectPosition: project.imagePosition ?? 'top' }}
                        unoptimized={project.image.endsWith('.svg')}
                        width={960}
                      />
                    ) : (
                      <span className="project-placeholder">
                        {project.name} preview coming soon
                      </span>
                    )}
                  </div>
                  <ul
                    aria-label={`${project.name} technology stack`}
                    className="project-tags"
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
