import Link from "next/link";
import GuideLayout from "./GuideLayout";
import { GUIDE_APPS, SITE_URL, guidePath, indexPath } from "./apps";
import type { GuidePageProps } from "./registry";
import { GuideBlock } from "./types";

function formatDate(iso: string, lang: "es" | "en"): string {
  return new Date(iso + "T12:00:00Z").toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "list":
      return (
        <ul className="list-disc pl-6 space-y-2">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "steps":
      return (
        <ol className="list-decimal pl-6 space-y-2">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
      );
    case "tip":
      return (
        <p className="rounded-lg bg-gray-100 dark:bg-gray-800 px-4 py-3 text-gray-800 dark:text-gray-200">{block.text}</p>
      );
  }
}

/** One guide: the article, its FAQ, sources and the other guides of the same app. */
export default function GuideArticle({ app, guide, related, alternates }: GuidePageProps) {
  const config = GUIDE_APPS[app];
  const t = config.text[guide.lang];
  const path = guidePath(app, guide.lang, guide.slug);
  const url = SITE_URL + path;

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.h1,
      description: guide.description,
      inLanguage: guide.lang === "es" ? "es-ES" : "en",
      dateModified: guide.updated,
      datePublished: guide.updated,
      mainEntityOfPage: url,
      image: SITE_URL + config.image[guide.lang],
      author: { "@type": "Person", name: "Gonzalo Barba", url: SITE_URL },
      publisher: { "@type": "Person", name: "Gonzalo Barba", url: SITE_URL },
      about: { "@type": "MobileApplication", name: config.name, operatingSystem: "iOS", url: `https://apps.apple.com/app/id${config.appId}` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: config.name, item: `${SITE_URL}/${app}` },
        { "@type": "ListItem", position: 2, name: t.indexTitle, item: SITE_URL + indexPath(app, guide.lang) },
        { "@type": "ListItem", position: 3, name: guide.h1, item: url },
      ],
    },
  ];
  if (guide.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return (
    <GuideLayout
      app={app}
      lang={guide.lang}
      path={path}
      title={guide.title}
      description={guide.description}
      alternates={alternates}
      jsonLd={jsonLd}
      campaign={`guide-${guide.lang}-${guide.id}`}
    >
      <article className="text-[17px] leading-relaxed text-gray-800 dark:text-gray-200">
        <header className="mb-10">
          <h1 className="font-mono text-3xl sm:text-4xl font-bold leading-tight text-gray-900 dark:text-white">{guide.h1}</h1>
          <p className="mt-3 font-mono text-sm text-gray-500 dark:text-gray-400">
            {t.updated} {formatDate(guide.updated, guide.lang)} · Gonzalo Barba
          </p>
          <div className="mt-6 space-y-4 text-lg">
            {guide.intro.map((text) => <p key={text}>{text}</p>)}
          </div>
        </header>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mb-10 space-y-4">
            <h2 className="font-mono text-2xl font-semibold text-gray-900 dark:text-white">{section.heading}</h2>
            {section.blocks.map((block, index) => <Block key={index} block={block} />)}
          </section>
        ))}

        {guide.faq && guide.faq.length > 0 && (
          <section className="mb-10">
            <h2 className="font-mono text-2xl font-semibold mb-4 text-gray-900 dark:text-white">{t.faq}</h2>
            <div className="space-y-3">
              {guide.faq.map(([question, answer]) => (
                <details key={question} className="rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {guide.sources && guide.sources.length > 0 && (
          <section className="mb-6 text-sm">
            <h2 className="font-mono font-semibold mb-2 text-gray-900 dark:text-white">{t.sources}</h2>
            <ul className="list-disc pl-6 space-y-1">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener" className="text-blue-600 dark:text-blue-400 hover:underline">{source.label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {t.disclaimer && <p className="text-sm text-gray-500 dark:text-gray-400">{t.disclaimer}</p>}
      </article>

      {related.length > 0 && (
        <nav className="mt-12">
          <h2 className="font-mono text-xl font-semibold mb-4">{t.related}</h2>
          <ul className="space-y-3">
            {related.map((other) => (
              <li key={other.id}>
                <Link href={guidePath(app, other.lang, other.slug)} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {other.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </GuideLayout>
  );
}
