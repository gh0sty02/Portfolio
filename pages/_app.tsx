import 'styles/globals.css';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import localFont from 'next/font/local';
import type { ReactElement, ReactNode } from 'react';
import { EasterEggs } from '@/components/easter-eggs/EasterEggs';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';

const inter = localFont({
  src: [
    { path: '../fonts/inter.woff2', weight: '100 900', style: 'normal' },
    { path: '../fonts/inter-italic.woff2', weight: '100 900', style: 'italic' },
  ],
});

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
      <style global jsx>{`
        :root {
          --font-text: ${inter.style.fontFamily};
        }
      `}</style>
      {getLayout(<Component {...pageProps} />)}
      <EasterEggs />
    </>
  );
}

export default MyApp;
