import { profile } from 'data/portfolio';
import type { ReactNode } from 'react';
import { PortfolioFrame } from './PortfolioFrame';
import { PortfolioNav, PortfolioWordmark } from './PortfolioNav';
import { ThemeToggle } from './ThemeToggle';

type PortfolioShellProps = {
  children: ReactNode;
};

export function PortfolioShell({ children }: PortfolioShellProps) {
  return (
    <PortfolioFrame>
      <a className="skip-link" data-od-id="skip-to-content" href="#content">
        Skip to content
      </a>
      <header className="site-header" data-od-id="site-header">
        <PortfolioWordmark />
        <div className="site-actions">
          <PortfolioNav />
          <span className="command-hint" data-od-id="command-menu-hint">
            <span>Menu</span>
            <kbd>Ctrl</kbd>
            <span>+</span>
            <kbd>K</kbd>
          </span>
          <ThemeToggle />
        </div>
      </header>
      <main className="portfolio-main" data-od-id="page-content" id="content">
        {children}
      </main>
      <footer className="site-footer" data-od-id="site-footer">
        <span>{profile.name} · Software engineer</span>
        {/* The brief explicitly requires a real anchor href for all internal navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a data-od-id="footer-work-link" href="/">Selected work</a>
      </footer>
    </PortfolioFrame>
  );
}
