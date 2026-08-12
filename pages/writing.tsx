import { publishedArticles, writingLinks } from 'data/portfolio';
import { Seo } from '@/components/portfolio/Seo';

export default function WritingPage() {
  return (
    <>
      <Seo
        description="Engineering notes and public writing by Pranay Yadav on JavaScript, algorithms, AI assistants, and maintainable product systems."
        path="/writing"
        title="Writing"
      />

      <section className="page-intro" data-od-id="writing-hero">
        <p className="eyebrow">Writing</p>
        <h1 className="page-title" data-od-id="writing-title">
          Writing from the workbench.
        </h1>
        <p className="page-lead" data-od-id="writing-intro">
          I publish practical notes about the systems I am building, the problems
          I run into, and the decisions that make a product easier to maintain.
        </p>

        <section aria-labelledby="writing-featured-title" className="empty-state" data-od-id="writing-featured">
          <h2 data-od-id="writing-featured-heading" id="writing-featured-title">
            Building Synaptic in public.
          </h2>
          <p>
            The current series follows Synaptic, a multi-agent AI assistant, from retrieval and memory to routing,
            observability, and multi-turn conversations. Each post focuses on a real engineering problem and the
            decision that resolved it.
          </p>
          <a
            className="back-link"
            data-od-id="writing-linkedin-featured"
            href="https://www.linkedin.com/in/pranayyadav02/"
            rel="noreferrer"
            target="_blank"
          >
            Read the series on LinkedIn
          </a>
        </section>

        <section aria-labelledby="writing-articles-title" className="published-articles" data-od-id="writing-articles">
          <h2 data-od-id="writing-articles-title" id="writing-articles-title">
            Published articles
          </h2>
          <div className="article-list" data-od-id="writing-article-list">
            {publishedArticles.map((article) => (
              <a
                className="article-link"
                data-od-id={`writing-article-${article.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`}
                href={article.url}
                key={article.url}
                rel="noreferrer"
                target="_blank"
              >
                <span className="article-platform">{article.platform}</span>
                <span>
                  <strong>{article.title}</strong>
                  <span className="article-summary">{article.summary}</span>
                </span>
                <span aria-hidden="true" className="article-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="writing-elsewhere-title" data-od-id="writing-elsewhere">
          <h2 data-od-id="writing-elsewhere-title" id="writing-elsewhere-title">
            Find me elsewhere
          </h2>
          <ul className="elsewhere-list" data-od-id="writing-elsewhere-list">
            {writingLinks.map((link) => (
              <li data-od-id={`writing-${link.platform.toLowerCase()}-link`} key={link.platform}>
                <a href={link.url} rel="noreferrer" target="_blank">
                  <span>{link.platform}</span>
                  <span>{link.meta}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </>
  );
}
