import type { GetStaticPaths, GetStaticProps } from "next";
import { EXVAPER_GUIDES } from "./content/exvaper";
import { GIGABYE_GUIDES } from "./content/gigabye";
import { guidePath, indexPath } from "./apps";
import { Guide, GuideAppId, GuideLang } from "./types";

const GUIDES: Record<GuideAppId, Guide[]> = { exvaper: EXVAPER_GUIDES, gigabye: GIGABYE_GUIDES };

export const GUIDE_LANGS: GuideLang[] = ["es", "en"];

export function guidesFor(app: GuideAppId, lang: GuideLang): Guide[] {
  return GUIDES[app].filter((guide) => guide.lang === lang);
}

/** Every language version of a guide, as path by language (for hreflang). */
export function alternatesOf(app: GuideAppId, id: string): Partial<Record<GuideLang, string>> {
  const result: Partial<Record<GuideLang, string>> = {};
  for (const guide of GUIDES[app]) {
    if (guide.id === id) result[guide.lang] = guidePath(app, guide.lang, guide.slug);
  }
  return result;
}

export function indexAlternates(app: GuideAppId): Partial<Record<GuideLang, string>> {
  return Object.fromEntries(GUIDE_LANGS.map((lang) => [lang, indexPath(app, lang)]));
}

/** Every guide page and index, for the sitemap. */
export function allGuidePages(): { path: string; alternates: Partial<Record<GuideLang, string>>; updated?: string }[] {
  const pages: { path: string; alternates: Partial<Record<GuideLang, string>>; updated?: string }[] = [];
  for (const app of Object.keys(GUIDES) as GuideAppId[]) {
    for (const lang of GUIDE_LANGS) {
      pages.push({ path: indexPath(app, lang), alternates: indexAlternates(app) });
    }
    for (const guide of GUIDES[app]) {
      pages.push({ path: guidePath(app, guide.lang, guide.slug), alternates: alternatesOf(app, guide.id), updated: guide.updated });
    }
  }
  return pages;
}

// Props of the pages under pages/<app>/<guias|guides>/.

export type GuidePageProps = { app: GuideAppId; guide: Guide; related: Guide[]; alternates: Partial<Record<GuideLang, string>> };
export type GuideIndexProps = { app: GuideAppId; lang: GuideLang; guides: Guide[]; alternates: Partial<Record<GuideLang, string>> };

export function guideStaticPaths(app: GuideAppId, lang: GuideLang): GetStaticPaths {
  return async () => ({
    paths: guidesFor(app, lang).map((guide) => ({ params: { slug: guide.slug } })),
    fallback: false,
  });
}

export function guideStaticProps(app: GuideAppId, lang: GuideLang): GetStaticProps<GuidePageProps> {
  return async ({ params }) => {
    const guides = guidesFor(app, lang);
    const guide = guides.find((candidate) => candidate.slug === params?.slug);
    if (!guide) return { notFound: true };
    return {
      props: {
        app,
        guide,
        related: guides.filter((candidate) => candidate.id !== guide.id),
        alternates: alternatesOf(app, guide.id),
      },
    };
  };
}

export function guideIndexStaticProps(app: GuideAppId, lang: GuideLang): GetStaticProps<GuideIndexProps> {
  return async () => ({ props: { app, lang, guides: guidesFor(app, lang), alternates: indexAlternates(app) } });
}
