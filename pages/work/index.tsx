import { Seo } from '@/components/portfolio/Seo';
import { WorkLog } from '@/components/portfolio/WorkLog';
import { featuredProjects, workEntries } from '@/data/portfolio';

const professional = workEntries.filter((entry) => entry.kind === 'Professional work');
const personal = workEntries.filter((entry) => entry.kind === 'Personal project');
const otherProjects = featuredProjects.filter(
  (project) => !workEntries.some((entry) => entry.title === project.name)
);

export default function WorkPage() {
  return (
    <>
      <Seo
        description="Professional work and personal projects by Pranay Yadav, each explained by the problem and the decision that solved it."
        path="/work"
        title="Work"
      />

      <div className="sheet intro">
        <h1>Work, by the decisions behind it</h1>
        <p>
          Professional work was done as an employee, so I describe the engineering and leave out
          private details. Personal projects are my own, and most of the code is public.
        </p>
      </div>

      <div className="sheet">
        <h2>Professional work</h2>
        <WorkLog entries={professional} />

        <h2>Personal projects</h2>
        <WorkLog entries={personal} />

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
