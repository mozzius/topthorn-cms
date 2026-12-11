import React from 'react';
import { withPrefix } from 'gatsby';
import useSiteMetadata from './SiteMetadata';

// Shared <head> contents, used via Gatsby's Head API from each page/template.
const SiteHead = ({ title: pageTitle }) => {
  const { title, description } = useSiteMetadata();
  const titleContent = pageTitle ? `${title} | ${pageTitle}` : title;
  return (
    <>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />

      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={`${withPrefix('/')}img/apple-icon-180x180.png`}
      />
      <link
        rel="icon"
        type="image/png"
        href={`${withPrefix('/')}img/favicon-32x32.png`}
        sizes="32x32"
      />
      <link
        rel="icon"
        type="image/png"
        href={`${withPrefix('/')}img/favicon-16x16.png`}
        sizes="16x16"
      />

      <meta name="theme-color" content="#2f2d5f" />

      <meta property="og:type" content="business.business" />
      <meta property="og:title" content={titleContent} />
      <meta property="og:url" content="/" />
    </>
  );
};

export default SiteHead;
