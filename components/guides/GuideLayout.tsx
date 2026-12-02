import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect } from "react";
import Header from "../header";
import { useLanguage } from "../../contexts/LanguageContext";
import { GUIDE_APPS, SITE_URL, appStoreLink, indexPath } from "./apps";
import { GuideAppId, GuideLang } from "./types";

type Props = {
  app: GuideAppId;
  lang: GuideLang;
  path: string;
  title: string;
  description: string;
  alternates: Partial<Record<GuideLang, string>>;
  jsonLd: object[];
  campaign: string;
  children: ReactNode;
};

/** Page frame of the guides: SEO head, site header, app header and the call to action at the end. */
export default function GuideLayout({ app, lang, path, title, description, alternates, jsonLd, campaign, children }: Props) {
  const config = GUIDE_APPS[app];
  const t = config.text[lang];
  const { language, setLanguage } = useLanguage();
  const url = SITE_URL + path;
  const image = SITE_URL + config.image[lang];
  const store = appStoreLink(config, campaign);

  // Someone reading in Spanish sees the rest of the site in Spanish too. It also runs after LanguageProvider
  // loads the saved language (a parent's effect runs after its children's), so the page's language wins.
  useEffect(() => {
    if (language !== lang) setLanguage(lang);
  }, [lang, language, setLanguage]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        {Object.entries(alternates).map(([hreflang, href]) => (
          <link key={hreflang} rel="alternate" hrefLang={hreflang} href={SITE_URL + href} />
        ))}
        {alternates.en && <link rel="alternate" hrefLang="x-default" href={SITE_URL + alternates.en} />}
        <meta name="apple-itunes-app" content={`app-id=${config.appId}`} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:locale" content={lang === "es" ? "es_ES" : "en_US"} />
        <meta name="twitter:card" content="summary_large_image" />
        {jsonLd.map((data, index) => (
          <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
        ))}
      </Head>
      <main lang={lang} className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header languageLinks={alternates} pageLanguage={lang} />
        <div className="max-w-3xl mx-auto px-6 py-12 sm:py-16">
          <nav className="font-mono text-sm flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
            <Link href={`/${app}${lang === "es" ? "?lang=es" : ""}`} className="flex items-center gap-2 font-semibold hover:underline">
              <Image src={config.logo} width={28} height={28} alt="" className="rounded-lg" />
              {t.appPage}
            </Link>
            <span className="text-gray-400" aria-hidden="true">/</span>
            <Link href={indexPath(app, lang)} className="text-blue-600 dark:text-blue-400 hover:underline">
              {t.allGuides}
            </Link>
          </nav>

          {children}

          <aside className="mt-14 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
            <Image
              src={config.image[lang]}
              width={598}
              height={1300}
              alt={config.name}
              className="w-32 shrink-0 rounded-xl shadow-md"
            />
            <div className="space-y-3">
              <h2 className="font-mono text-xl font-bold">{t.ctaTitle}</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{t.ctaText}</p>
              <a
                href={store}
                className="inline-block font-mono font-semibold px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
              >
                {t.download}
              </a>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
