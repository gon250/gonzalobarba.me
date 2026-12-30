import type { GetServerSideProps } from "next";
import localFont from "next/font/local";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect } from "react";
import Header from "../header";
import { useLanguage } from "../../contexts/LanguageContext";
import { content, Lang } from "./content";
import logo from "../../public/nonomar-logo.png";
import cards from "../../public/nonomar/cards.svg";

const SITE_URL = "https://gonzalobarba.me";

/// The letter of the game's titles. SIL Open Font License, in LilitaOne-OFL.txt.
export const titleFont = localFont({ src: "./LilitaOne-Regular.ttf" });

export type NonomarPageProps = { lang: Lang };

/// The language comes only from the URL, so what the app opens doesn't depend on earlier visits:
/// ?lang=es is Spanish, and no language or any other one is English.
export const nonomarProps: GetServerSideProps<NonomarPageProps> = async ({ query }) => ({
  props: { lang: query.lang === "es" ? "es" : "en" },
});

/// The colours of the game (Nonomar/DesignSystem/Theme.swift), by day and by night.
const THEME = [
  "[--sea:#0F8FA3] [--sand-light:#FFF0CD] [--sand:#F2CF8E] [--foam:#E9FDFF] [--ink:#0B3140] [--paper:#FFFFFF] [--link:#0B7388]",
  "dark:[--sea:#0A4557] dark:[--sand-light:#0A2A3A] dark:[--sand:#0A2A3A] dark:[--foam:#148FA3] dark:[--ink:#EAF6F7] dark:[--paper:#12384A] dark:[--link:#BFE3EA]",
].join(" ");

type Props = { lang: Lang; path: "/nonomar" | "/nonomar/privacy"; title: string; children: ReactNode; gallery?: boolean };

export default function NonomarLayout({ lang, path, title, children, gallery = false }: Props) {
  const t = content[lang];
  const query = lang === "es" ? "?lang=es" : "";
  const { language, setLanguage } = useLanguage();

  // As in the guides: the rest of the site follows the language of the page.
  useEffect(() => {
    if (language !== lang) setLanguage(lang);
  }, [lang, language, setLanguage]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={t.tagline} />
        <link rel="canonical" href={SITE_URL + path + query} />
        <link rel="alternate" hrefLang="en" href={SITE_URL + path} />
        <link rel="alternate" hrefLang="es" href={`${SITE_URL}${path}?lang=es`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={t.tagline} />
        <meta property="og:image" content={`${SITE_URL}/nonomar-logo.png`} />
      </Head>
      <main
        lang={lang}
        className={`${THEME} min-h-screen bg-[--sea] text-[--ink] [font-family:ui-rounded,'SF_Pro_Rounded',system-ui,sans-serif]`}
      >
        <div className="bg-[--paper]">
          <Header languageLinks={{ en: path, es: `${path}?lang=es` }} pageLanguage={lang} />
        </div>

        <div className="bg-gradient-to-b from-[--sand-light] to-[--sand]">
          <div className="max-w-3xl mx-auto px-6 pt-8 pb-10">
            <Link href="/" className="font-semibold hover:underline">
              {t.backToHome}
            </Link>
            <header className="mt-6 flex flex-col sm:flex-row sm:items-center gap-6">
              <Image src={logo} width={112} height={112} alt="" className="rounded-[26px] border-4 border-white shadow-md" priority />
              <div className="space-y-3">
                <h1 className={`${titleFont.className} text-5xl`}>Nonomar</h1>
                <p className="text-lg font-medium">{t.tagline}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
                  <span className="rounded-full bg-[#FFC93C] px-4 py-1.5 text-sm font-bold text-[#0B3140]">{t.comingSoon}</span>
                  <Link href={`/nonomar${query}`} className="underline underline-offset-4 hover:no-underline">{t.supportLink}</Link>
                  <Link href={`/nonomar/privacy${query}`} className="underline underline-offset-4 hover:no-underline">{t.privacyLink}</Link>
                </div>
              </div>
            </header>
            {gallery && <Image src={cards} alt={t.cardsAlt} className="mt-10 w-full h-auto" priority />}
          </div>
          <Waves />
        </div>

        <div className="max-w-3xl mx-auto px-6 pt-8 pb-16">{children}</div>
      </main>
    </>
  );
}

/// Where the sand meets the sea, with a line of foam.
function Waves() {
  const crest = "q70,-22 140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0 t140,0";
  return (
    <svg viewBox="0 0 1680 40" className="block w-full h-10 -mb-px" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d={`M0,16 ${crest} V38 H0 z`} className="fill-[--foam]" />
      <path d={`M0,25 ${crest} V40 H0 z`} className="fill-[--sea]" />
    </svg>
  );
}
