import { StaticImageData } from "next/image";
import exvaperLogo from "../../public/exvaper-logo.png";
import gigabyeLogo from "../../public/gigabye-logo.png";
import { GuideAppId, GuideLang } from "./types";

export const SITE_URL = "https://gonzalobarba.me";

/** Path segment of the guides in each language: /exvaper/guias/… and /exvaper/guides/… */
export const SECTION: Record<GuideLang, string> = { es: "guias", en: "guides" };

/**
 * App Store provider token (App Store Connect → App Analytics → Campaigns). With it, every App Store link
 * carries a campaign (`ct`) per guide, and App Store Connect shows the downloads each guide brings.
 * Leave it empty until it is known: links then go to the plain App Store page.
 */
export const PROVIDER_TOKEN = "";

type AppText = {
  /** Name of the guides index, e.g. "Guías para dejar de vapear". */
  indexTitle: string;
  indexDescription: string;
  indexIntro: string;
  /** The box that sends readers to the App Store. */
  ctaTitle: string;
  ctaText: string;
  download: string;
  appPage: string;
  allGuides: string;
  related: string;
  faq: string;
  sources: string;
  updated: string;
  disclaimer?: string;
};

export type GuideApp = {
  id: GuideAppId;
  name: string;
  appId: string;
  logo: StaticImageData;
  /** Screenshot shown next to the call to action, and the share image. */
  image: Record<GuideLang, string>;
  text: Record<GuideLang, AppText>;
};

export const GUIDE_APPS: Record<GuideAppId, GuideApp> = {
  exvaper: {
    id: "exvaper",
    name: "Exvaper",
    appId: "6833396669",
    logo: exvaperLogo,
    image: { es: "/exvaper/es-2-sos.jpg", en: "/exvaper/en-2-sos.jpg" },
    text: {
      es: {
        indexTitle: "Guías para dejar de vapear",
        indexDescription: "Cómo dejar de vapear, qué pasa en tu cuerpo, cuánto dura la abstinencia y si es mejor dejarlo de golpe o poco a poco.",
        indexIntro: "Lo que necesitas saber para dejar el vaper: un plan paso a paso, qué esperar cada día y cómo aguantar los antojos. Escrito por quien hace Exvaper, con fuentes.",
        ctaTitle: "Exvaper te acompaña cada día",
        ctaText: "Un SOS de 2 minutos para cuando aprieta el antojo, tu racha y el dinero que ahorras, y los logros de salud según pasan los días. Pago único, sin suscripción, 3 días gratis.",
        download: "Descargar en la App Store",
        appPage: "Exvaper",
        allGuides: "Todas las guías",
        related: "Sigue leyendo",
        faq: "Preguntas frecuentes",
        sources: "Fuentes",
        updated: "Actualizado el",
        disclaimer: "Esta guía es informativa y no sustituye el consejo de un profesional sanitario. Si tienes dudas de salud o usas tratamiento para dejar la nicotina, consulta con tu médico o farmacéutico.",
      },
      en: {
        indexTitle: "Guides to quit vaping",
        indexDescription: "How to quit vaping, what happens to your body, how long withdrawal lasts and whether to quit cold turkey or cut down.",
        indexIntro: "What you need to know to quit your vape: a step-by-step plan, what to expect each day and how to ride out cravings. Written by the maker of Exvaper, with sources.",
        ctaTitle: "Exvaper is with you every day",
        ctaText: "A 2-minute SOS for when a craving hits, your streak and the money you save, and health milestones as the days go by. One payment, no subscription, 3 days free.",
        download: "Download on the App Store",
        appPage: "Exvaper",
        allGuides: "All guides",
        related: "Keep reading",
        faq: "Frequently asked questions",
        sources: "Sources",
        updated: "Updated",
        disclaimer: "This guide is for information only and is not a substitute for advice from a health professional. If you have health concerns or use a stop-smoking treatment, talk to your doctor or pharmacist.",
      },
    },
  },
  gigabye: {
    id: "gigabye",
    name: "Gigabye",
    appId: "6840165363",
    logo: gigabyeLogo,
    image: { es: "/gigabye/es-1-home.jpg", en: "/gigabye/en-1-home.jpg" },
    text: {
      es: {
        indexTitle: "Guías para liberar espacio en el iPhone",
        indexDescription: "Qué hacer cuando el iPhone o iCloud están llenos, cómo borrar fotos repetidas y cómo elegir un limpiador de fotos sin suscripción.",
        indexIntro: "Cómo recuperar espacio en el iPhone y en iCloud sin perder lo que importa: qué ocupa más, qué se puede borrar con seguridad y qué ajustes de iOS ayudan.",
        ctaTitle: "Gigabye lo hace por ti",
        ctaText: "Encuentra fotos parecidas, capturas, fotos borrosas y vídeos grandes, los deja seleccionados y libera espacio de un toque. Todo en tu iPhone, pago único de 4,99 € y sin suscripción.",
        download: "Descargar en la App Store",
        appPage: "Gigabye",
        allGuides: "Todas las guías",
        related: "Sigue leyendo",
        faq: "Preguntas frecuentes",
        sources: "Fuentes",
        updated: "Actualizado el",
      },
      en: {
        indexTitle: "Guides to free up iPhone storage",
        indexDescription: "What to do when your iPhone or iCloud is full, how to delete duplicate photos and how to pick a photo cleaner with no subscription.",
        indexIntro: "How to get space back on your iPhone and in iCloud without losing what matters: what takes the most room, what is safe to delete and which iOS settings help.",
        ctaTitle: "Gigabye does it for you",
        ctaText: "It finds similar shots, screenshots, blurry photos and large videos, selects them for you and frees up space in one tap. Everything stays on your iPhone. One payment of $4.99, no subscription.",
        download: "Download on the App Store",
        appPage: "Gigabye",
        allGuides: "All guides",
        related: "Keep reading",
        faq: "Frequently asked questions",
        sources: "Sources",
        updated: "Updated",
      },
    },
  },
};

/** The App Store link, with a campaign per guide once PROVIDER_TOKEN is set. */
export function appStoreLink(app: GuideApp, campaign: string): string {
  const base = `https://apps.apple.com/app/id${app.appId}`;
  if (!PROVIDER_TOKEN) return base;
  const ct = campaign.slice(0, 40);
  return `${base}?pt=${PROVIDER_TOKEN}&ct=${encodeURIComponent(ct)}&mt=8`;
}

export function indexPath(app: GuideAppId, lang: GuideLang): string {
  return `/${app}/${SECTION[lang]}`;
}

export function guidePath(app: GuideAppId, lang: GuideLang, slug: string): string {
  return `${indexPath(app, lang)}/${slug}`;
}
