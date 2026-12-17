import Head from "next/head";
import { site } from "../data/site";

// Per-page title, description and social preview tags
export default function Seo({ title, description = site.description, path = "/" }) {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.specialization}`;
  const url = `${site.url}${path}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} key="description" />
      <link rel="canonical" href={url} key="canonical" />
      <meta property="og:title" content={fullTitle} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:url" content={url} key="og:url" />
    </Head>
  );
}
