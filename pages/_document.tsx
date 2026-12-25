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
        theme === 'dark' ? '#16201a' : '#f4f4ee'
      );
    } catch {
      document.documentElement.dataset.theme = 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f4f4ee');
    }
  })();
`;

class MyDocument extends Document {
  render() {
    return (
      <Html data-scroll-behavior="smooth" lang="en">
        <Head>
          <link href="/favicon.ico" rel="icon" sizes="48x48" />
          <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
          <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
          <meta content="#f4f4ee" name="theme-color" />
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
