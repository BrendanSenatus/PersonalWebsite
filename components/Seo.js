import Head from "next/head";
import { site } from "../data/site";

// Per-page title, description and social preview tags. `title` must not include the name: it's appended here.
export default function Seo({
  title,
  description = site.description,
  path = "/",
  image = site.ogImage.src,
  imageAlt = site.ogImage.alt,
  noindex = false,
}) {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.specialization}`;
  const url = `${site.url}${path}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} key="description" />
      {noindex ? (
        <meta name="robots" content="noindex" key="robots" />
      ) : (
        <link rel="canonical" href={url} key="canonical" />
      )}
      <meta property="og:title" content={fullTitle} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:url" content={url} key="og:url" />
      <meta property="og:image" content={`${site.url}${image}`} key="og:image" />
      <meta property="og:image:width" content="1200" key="og:image:width" />
      <meta property="og:image:height" content="630" key="og:image:height" />
      <meta property="og:image:alt" content={imageAlt} key="og:image:alt" />
      <meta name="twitter:image:alt" content={imageAlt} key="twitter:image:alt" />
    </Head>
  );
}
