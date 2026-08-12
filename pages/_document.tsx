import Document, { Html, Head, Main, NextScript } from 'next/document';

const themeInitializer = `
  (() => {
    try {
      const savedTheme = localStorage.getItem('portfolio-theme');
      const theme = savedTheme === 'dark' || savedTheme === 'light'
        ? savedTheme
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = 'light';
    }
  })();
`;

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
          <meta content="#fcfcfc" name="theme-color" />
          <script dangerouslySetInnerHTML={{ __html: themeInitializer }} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
