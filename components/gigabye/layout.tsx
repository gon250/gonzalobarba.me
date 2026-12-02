import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { ReactNode, useEffect } from "react";
import Header from "../header";
import { useLanguage } from "../../contexts/LanguageContext";
import { APP_ID, APP_STORE_URL, content, Lang } from "./content";
import logo from "../../public/gigabye-logo.png";

/// Picks the language from ?lang=es|en (the App Store links each listing to its language), then the site setting.
export function useGigabyeLanguage(): Lang {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const requested = router.query.lang;

  useEffect(() => {
    if ((requested === "es" || requested === "en") && requested !== language) {
      setLanguage(requested);
    }
  }, [requested, language, setLanguage]);

  return requested === "es" || requested === "en" ? requested : language;
}

const GALLERY = ["1-home", "2-similar", "3-rescue", "5-private"];

export default function GigabyeLayout({ lang, title, children, gallery = false }: { lang: Lang; title: string; children: ReactNode; gallery?: boolean }) {
  const t = content[lang];
  const query = lang === "es" ? "?lang=es" : "";

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={t.tagline} />
        <meta name="apple-itunes-app" content={`app-id=${APP_ID}`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={t.tagline} />
        <meta property="og:image" content={`https://gonzalobarba.me/gigabye/${lang}-1-home.jpg`} />
      </Head>
      <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header />
        <section className="max-w-3xl mx-auto px-6 py-16 font-mono">
          <Link href="/" className="text-blue-600 hover:underline">
            {t.backToHome}
          </Link>
          <header className="mt-6 mb-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <Image src={logo} width={72} height={72} alt="Gigabye" className="rounded-2xl shadow-md" />
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Gigabye</h1>
              <p className="text-base text-gray-600 dark:text-gray-300">{t.tagline}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <Link href={APP_STORE_URL} className="font-semibold text-gray-900 underline decoration-[#D4FF3F] decoration-4 underline-offset-4 dark:text-[#D4FF3F] dark:no-underline hover:underline">{t.download}</Link>
                <Link href={`/gigabye${query}`} className="text-blue-600 hover:underline">{t.supportLink}</Link>
                <Link href={lang === "es" ? "/gigabye/guias" : "/gigabye/guides"} className="text-blue-600 hover:underline">{t.guidesLink}</Link>
                <Link href={`/gigabye/privacy${query}`} className="text-blue-600 hover:underline">{t.privacyLink}</Link>
              </div>
            </div>
          </header>
          {gallery && (
            <div className="-mx-6 mb-14 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
              {GALLERY.map((name, index) => (
                <Image
                  key={name}
                  src={`/gigabye/${lang}-${name}.jpg`}
                  width={598}
                  height={1300}
                  alt={t.galleryAlt[index]}
                  className="w-44 shrink-0 snap-start rounded-2xl shadow-md sm:w-full"
                  priority={index === 0}
                />
              ))}
            </div>
          )}
          {children}
        </section>
      </main>
    </>
  );
}
