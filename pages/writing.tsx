import { ArticleList } from '@/components/portfolio/ArticleList';
import { Seo } from '@/components/portfolio/Seo';
import Link from 'next/link';

export default function WritingPage() {
  return (
    <>
      <Seo
        description="Articles by Pranay Yadav on JavaScript, algorithms and AI systems, plus progress posts from current projects."
        path="/writing"
        title="Writing"
      />

      <div className="sheet intro">
        <h1>Writing from the workbench</h1>
        <p>
          I publish practical notes about the systems I am building, the problems I run into, and
          the decisions that make a product easier to maintain.
        </p>
      </div>

      <div className="sheet">
        <h2>Articles</h2>
        <ArticleList />

        <h2>Building in public</h2>
        <p>
          I am building <Link href="/work/synaptic">Synaptic</Link>, a multi-agent AI assistant,
          and post progress{' '}
          <a href="https://www.linkedin.com/in/pranayyadav02/" rel="noreferrer" target="_blank">
            on LinkedIn
          </a>
          .
        </p>
      </div>
    </>
  );
}
