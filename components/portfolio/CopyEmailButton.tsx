import { useState } from 'react';

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'unavailable'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('unavailable');
    }
  };

  const message =
    status === 'copied'
      ? 'Email copied.'
      : status === 'unavailable'
        ? 'Copy is unavailable. Select the email address above.'
        : '';

  return (
    <div>
      <button
        className="copy-button"
        data-od-id="copy-email-button"
        onClick={copyEmail}
        type="button"
        aria-describedby="copy-status"
      >
        Copy email
      </button>
      <span aria-live="polite" className="copy-status" data-od-id="copy-status" id="copy-status">
        {message}
      </span>
    </div>
  );
}
