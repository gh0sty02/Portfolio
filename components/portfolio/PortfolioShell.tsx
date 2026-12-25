import { contactLinks, enquiryUrl, profile } from 'data/portfolio';
import Link from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { MarginNote } from './MarginNote';
import { PortfolioNav, PortfolioWordmark } from './PortfolioNav';
import { ThemeToggle } from './ThemeToggle';

type PortfolioShellProps = {
  children: ReactNode;
};

export function PortfolioShell({ children }: PortfolioShellProps) {
  const { pathname } = useRouter();

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <PortfolioWordmark />
        <div className="site-actions">
          <PortfolioNav />
          <ThemeToggle />
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="sheet site-footer">
        {pathname === '/contact' ? null : (
          <>
            <h2>Contact</h2>
            <div className="work-summary">
              <p>
                Tell me what you want to achieve and what you are working with today.
                Write to <a href={enquiryUrl}>{profile.email}</a>.
              </p>
              <MarginNote>
                Useful things to include: the problem, what should exist at the end,
                your timeline, and any code already in place.
              </MarginNote>
            </div>
          </>
        )}
        <ul className="link-row">
          {contactLinks
            .filter((link) => link.label !== 'Email')
            .map((link) => (
              <li key={link.label}>
                <a href={link.href} rel="noreferrer" target="_blank">
                  {link.label}
                </a>
              </li>
            ))}
          <li>
            <Link href="/skills">Skills</Link>
          </li>
        </ul>
      </footer>
    </>
  );
}
