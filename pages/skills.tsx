import { skillCategories } from 'data/portfolio';
import { Seo } from '@/components/portfolio/Seo';
import Link from 'next/link';

const categoryNotes: Record<string, string> = {
  Languages: 'Core languages for product, application, and data work.',
  Interface: 'Responsive interfaces, client state, and useful visualization.',
  Backend: 'APIs, events, and the persistence layers behind product behavior.',
  Quality: 'Confidence-building practices for iteration and release.',
  'Tooling and learning': 'Delivery infrastructure and current areas of active practice.',
};

export default function SkillsPage() {
  return (
    <>
      <Seo
        description="A practical index of Pranay Yadav's skills across TypeScript, React, Next.js, GraphQL, AI workflows, and software quality."
        path="/skills"
        title="Skills"
      />

      <section className="page-intro" data-od-id="skills-hero">
        <p className="eyebrow">Skills</p>
        <h1 className="page-title" data-od-id="skills-title">
          The tools are only useful in service of the product.
        </h1>
        <p className="page-lead" data-od-id="skills-intro">
          A practical inventory of the languages, systems, and quality practices I use to carry work from
          an idea to a dependable release.
        </p>
      </section>

      <section aria-label="Technical skills" className="skill-catalog" data-od-id="skills-catalog">
        {skillCategories.map((category) => {
          const id = category.title.toLowerCase().replaceAll(' ', '-');

          return (
            <article className="skill-group" data-od-id={`skills-${id}`} key={category.title}>
              <h2 data-od-id={`skills-${id}-title`}>{category.title}</h2>
              <div>
                <p>{categoryNotes[category.title] ?? category.note}</p>
                <ul className="skill-list" data-od-id={`skills-${id}-list`}>
                  {category.all.map((skill) => (
                    <li data-od-id={`skills-${id}-${skill.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`} key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <section className="page-intro" data-od-id="skills-closing">
        <p className="page-title">Skills explain the range. The work pages show the judgment behind them.</p>
        <Link className="back-link" data-od-id="skills-work-link" href="/">
          View selected work
        </Link>
      </section>
    </>
  );
}
