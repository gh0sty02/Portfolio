import 'styles/globals.css';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import type { ReactElement, ReactNode } from 'react';
import { EasterEggs } from '@/components/easter-eggs/EasterEggs';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';

type NextPageWithLayout = NextPage & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout =
    Component.getLayout ??
    ((page: ReactElement) => <PortfolioShell>{page}</PortfolioShell>);

  return (
    <>
      {getLayout(<Component {...pageProps} />)}
      <EasterEggs />
    </>
  );
}

export default MyApp;
