import { publishedArticles } from 'data/portfolio';

export const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
  year: 'numeric',
});

const newestFirst = [...publishedArticles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

export function ArticleList({ limit }: { limit?: number }) {
  return (
    <ul className="list">
      {newestFirst.slice(0, limit).map((article) => (
        <li key={article.url}>
          <a href={article.url} rel="noreferrer" target="_blank">
            {article.title}
          </a>
          <p>
            <span className="muted">
              <time dateTime={article.publishedAt}>
                {dateFormat.format(new Date(article.publishedAt))}
              </time>{' '}
              on {article.platform}.
            </span>{' '}
            {article.summary}
          </p>
        </li>
      ))}
    </ul>
  );
}
