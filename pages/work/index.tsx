import { Seo } from '@/components/portfolio/Seo';
import { WorkList } from '@/components/portfolio/WorkList';
import { featuredProjects } from '@/data/portfolio';
import { getWork, type Work } from '@/lib/case-studies';
import type { GetStaticProps } from 'next';

type WorkPageProps = { work: Work[] };

export const getStaticProps: GetStaticProps<WorkPageProps> = () => ({ props: { work: getWork() } });

const otherProjects = featuredProjects.filter((project) => project.name !== 'Synaptic');

export default function WorkPage({ work }: WorkPageProps) {
  return (
    <>
      <Seo
        description="Work by Pranay Yadav: client onboarding automation, human-supervised AI software delivery, AI search, and enterprise data tools."
        path="/work"
        title="Work"
      />

      <div className="sheet intro">
        <h1>Work, and the decisions behind it</h1>
        <p>
          Professional work was done as an employee, so I describe the engineering and leave out
          private details. Personal projects are my own.
        </p>
      </div>

      <div className="sheet">
        <h2>Selected work</h2>
        <WorkList work={work} />

        <h2>More projects</h2>
        <ul className="list">
          {otherProjects.map((project) => (
            <li key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="link-row">
                {project.liveUrl ? (
                  <a href={project.liveUrl} rel="noreferrer" target="_blank">
                    Open {project.name}
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a href={project.githubUrl} rel="noreferrer" target="_blank">
                    {project.name} code
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
