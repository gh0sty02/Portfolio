import type { ReactNode } from 'react';

type PortfolioFrameProps = {
  children: ReactNode;
};

export function PortfolioFrame({ children }: PortfolioFrameProps) {
  return <div className="portfolio-frame">{children}</div>;
}
