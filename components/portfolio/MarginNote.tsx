import type { ReactNode } from 'react';

/** Sits in the margin on wide screens and under its text on narrow ones. */
export function MarginNote({ children }: { children: ReactNode }) {
  return <small className="note">{children}</small>;
}
