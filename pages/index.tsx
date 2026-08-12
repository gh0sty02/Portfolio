import { Seo } from '@/components/portfolio/Seo';
import { featuredProjects, profile, siteUrl } from '@/data/portfolio';
import type { NextPage } from 'next';
import Image from 'next/image';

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
        description="Portfolio of Pranay Yadav, a Senior Software Engineer building web products, product systems, and practical engineering tools."
        title="Projects"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        type="application/ld+json"
      />

      <div data-od-id="work-page">
        <section className="page-intro" data-od-id="work-hero">
          <p className="home-greeting" data-od-id="work-hero-eyebrow">
            Hi, I&apos;m Pranay.
          </p>
          <h1 className="page-title" data-od-id="work-title">
            Projects, with the engineering behind them.
          </h1>
          <p className="page-lead" data-od-id="work-hero-copy">
            I&apos;m a Senior Software Engineer at Dentsu, building web products,
            the systems that support them, and practical tools that help teams
            ship with confidence.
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
