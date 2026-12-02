// Guides: articles that answer what people search for (how to quit vaping, iPhone storage full…) and
// point to the app. Each guide exists in Spanish and English, linked by `id` for hreflang.

export type GuideLang = "es" | "en";
export type GuideAppId = "exvaper" | "gigabye";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "tip"; text: string };

export type GuideSection = { heading: string; blocks: GuideBlock[] };

export type Guide = {
  /** Same in every language, used to link the translations. */
  id: string;
  lang: GuideLang;
  slug: string;
  /** <title>, under ~60 characters. */
  title: string;
  /** Meta description, under ~155 characters. */
  description: string;
  h1: string;
  intro: string[];
  sections: GuideSection[];
  faq?: [string, string][];
  /** Sources for health or technical claims. */
  sources?: { label: string; url: string }[];
  /** ISO date of the last review of the text. */
  updated: string;
};
