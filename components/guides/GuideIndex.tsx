import Link from "next/link";
import GuideLayout from "./GuideLayout";
import { GUIDE_APPS, SITE_URL, guidePath, indexPath } from "./apps";
import type { GuideIndexProps } from "./registry";

/** The list of an app's guides in one language. */
export default function GuideIndex({ app, lang, guides, alternates }: GuideIndexProps) {
  const config = GUIDE_APPS[app];
  const t = config.text[lang];
  const path = indexPath(app, lang);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.indexTitle,
      description: t.indexDescription,
      inLanguage: lang === "es" ? "es-ES" : "en",
      url: SITE_URL + path,
      hasPart: guides.map((guide) => ({ "@type": "Article", headline: guide.h1, url: SITE_URL + guidePath(app, lang, guide.slug) })),
    },
  ];

  return (
    <GuideLayout
      app={app}
      lang={lang}
      path={path}
      title={`${t.indexTitle} · ${config.name}`}
      description={t.indexDescription}
      alternates={alternates}
      jsonLd={jsonLd}
      campaign={`guides-${lang}`}
    >
      <h1 className="font-mono text-3xl sm:text-4xl font-bold leading-tight">{t.indexTitle}</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t.indexIntro}</p>
      <ul className="mt-10 space-y-4">
        {guides.map((guide) => (
          <li key={guide.id}>
            <Link
              href={guidePath(app, lang, guide.slug)}
              className="block rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
            >
              <h2 className="font-mono text-lg font-semibold">{guide.h1}</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </GuideLayout>
  );
}
