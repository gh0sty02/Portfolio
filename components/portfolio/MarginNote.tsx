import { type ReactNode, useId, useState } from 'react';

/** Sits in the margin on wide screens. On narrow screens the reader opens it in place. */
export function MarginNote({ children }: { children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <>
      {' '}
      <button
        aria-controls={id}
        aria-expanded={open}
        className="note-toggle"
        onClick={() => setOpen(!open)}
        type="button"
      >
        note
      </button>
      <span className="note" id={id}>
        {children}
      </span>
    </>
  );
}
