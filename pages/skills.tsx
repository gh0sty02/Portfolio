import { Seo } from '@/components/portfolio/Seo';
import { skillCategories } from '@/data/portfolio';
import Link from 'next/link';

export default function SkillsPage() {
  return (
    <>
      <Seo
        description="A practical index of Pranay Yadav's skills across TypeScript, React, Next.js, GraphQL, AI workflows, and software quality."
        path="/skills"
        title="Skills"
      />

      <div className="sheet intro">
        <h1>The tools are only useful in service of the product</h1>
        <p>
          The languages, systems and quality practices I use to carry work from an idea to a
          dependable release. The <Link href="/work">work page</Link> shows the judgment behind
          them.
        </p>
      </div>

      <div className="sheet">
        {skillCategories.map((category) => (
          <section key={category.title}>
            <h2 className="job">{category.title}</h2>
            <p>{category.all.join(', ')}.</p>
          </section>
        ))}
      </div>
    </>
  );
}
