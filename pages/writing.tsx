import { ArticleList, dateFormat } from '@/components/portfolio/ArticleList';
import { Seo } from '@/components/portfolio/Seo';
import { synapticPosts } from '@/data/portfolio';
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

        <h2 id="building-synaptic">Building Synaptic</h2>
        <p>
          Short LinkedIn posts about what broke and what I changed while building{' '}
          <Link href="/work/synaptic">Synaptic</Link>, in reading order.
        </p>
        <ol className="series">
          {synapticPosts.map((post) => (
            <li key={post.url}>
              <a href={post.url} rel="noreferrer" target="_blank">
                {post.title}
              </a>
              <time className="muted" dateTime={post.publishedAt}>
                {dateFormat.format(new Date(post.publishedAt))}
              </time>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
