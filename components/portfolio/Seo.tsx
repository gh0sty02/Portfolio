import { siteUrl } from 'data/portfolio';
import Head from 'next/head';

type SeoProps = {
  description: string;
  noindex?: boolean;
  path?: string;
  title: string;
};

const siteName = 'Pranay Yadav';
const socialImage = `${siteUrl}/social-card.png`;

export function Seo({ description, noindex = false, path = '/', title }: SeoProps) {
  const canonicalUrl = new URL(path, siteUrl).toString();
  const pageTitle = `${title} | ${siteName}`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta content={description} name="description" />
      <link href={canonicalUrl} rel="canonical" />
      <meta content={noindex ? 'noindex' : 'index,follow'} name="robots" />
      <meta content={pageTitle} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content="website" property="og:type" />
      <meta content={canonicalUrl} property="og:url" />
      <meta content={socialImage} property="og:image" />
      <meta content="1200" property="og:image:width" />
      <meta content="630" property="og:image:height" />
      <meta content={siteName} property="og:site_name" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content={pageTitle} name="twitter:title" />
      <meta content={description} name="twitter:description" />
      <meta content={socialImage} name="twitter:image" />
    </Head>
  );
}
