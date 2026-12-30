import type { GetServerSideProps } from "next";
import { SITE_URL } from "../components/guides/apps";
import { allGuidePages } from "../components/guides/registry";

// The site's pages without a URL per language. The guides add theirs, with hreflang alternates.
const PAGES = ["/", "/exvaper", "/exvaper/privacy", "/gigabye", "/gigabye/privacy", "/nonomar", "/nonomar/privacy", "/balanzia", "/mareas-sanlucar"];

function escape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function buildSitemap(): string {
  const urls = PAGES.map((path) => `  <url><loc>${escape(SITE_URL + path)}</loc></url>`);
  for (const page of allGuidePages()) {
    const alternates = Object.entries(page.alternates).map(
      ([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escape(SITE_URL + href)}"/>`,
    );
    if (page.alternates.en) {
      alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(SITE_URL + page.alternates.en)}"/>`);
    }
    urls.push(
      [
        "  <url>",
        `    <loc>${escape(SITE_URL + page.path)}</loc>`,
        ...(page.updated ? [`    <lastmod>${page.updated}</lastmod>`] : []),
        ...alternates,
        "  </url>",
      ].join("\n"),
    );
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=86400");
  res.write(buildSitemap());
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
