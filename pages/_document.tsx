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
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        'content',
        theme === 'dark' ? '#1d1f24' : '#fcfcfc'
      );
    } catch {
      document.documentElement.dataset.theme = 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fcfcfc');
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
