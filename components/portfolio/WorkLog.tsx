import { caseStudies } from 'data/case-studies';
import type { WorkEntry } from 'data/portfolio';
import Link from 'next/link';
import { MarginNote } from './MarginNote';

export function WorkLog({ entries, showKind = false }: { entries: WorkEntry[]; showKind?: boolean }) {
  return entries.map((entry) => {
    const hasPage = caseStudies.some((study) => study.slug === entry.id);
    const href = `/work/${entry.id}`;

    return (
      <article className="entry" id={entry.id} key={entry.id}>
        <h3>{hasPage ? <Link href={href}>{entry.title}</Link> : entry.title}</h3>
        {showKind ? <p className="muted">{entry.kind}</p> : null}
        <dl>
          <dt>Problem</dt>
          <dd>{entry.problem}</dd>
          <dt>Decision</dt>
          <dd>
            <strong>{entry.decision}</strong>
            <MarginNote>{entry.note}</MarginNote>
          </dd>
        </dl>
        {hasPage ? (
          <p className="entry-link">
            <Link href={href}>Read about {entry.title}</Link>
          </p>
        ) : null}
      </article>
    );
  });
}
