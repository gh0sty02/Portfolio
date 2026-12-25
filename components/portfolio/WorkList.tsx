import type { Work } from '@/lib/case-studies';
import Link from 'next/link';
import { MarginNote } from './MarginNote';

export function WorkList({ work }: { work: Work[] }) {
  return work.map((item) => (
    <article className="work" id={item.slug} key={item.slug}>
      <h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3>
      <p className="muted">
        {item.kind}. {item.role}.
      </p>
      <div className="work-summary">
        <p>{item.summary}</p>
        <MarginNote>{item.note}</MarginNote>
      </div>
      {item.proof ? (
        <p className="proof">
          <strong>{item.proof}.</strong> {item.proofNote}
        </p>
      ) : null}
      {item.href ? (
        <p className="work-link">
          <Link aria-label={`Read case study: ${item.title}`} href={item.href}>
            Read case study
          </Link>
        </p>
      ) : null}
    </article>
  ));
}
