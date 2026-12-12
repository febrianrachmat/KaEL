import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { dictionaries, type Locale } from "./dictionary";
import { isLocale, ogLocale, pageAlternates } from "./paths";

type PageKey = "collection" | "about" | "contact" | "credits" | "compare" | "tradeIn";

/** Resolves the [lang] param; unknown values fall back to English. */
export async function resolveLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : "en";
}

/** Localised title, description, canonical, hreflang and Open Graph for a static page. */
export function pageMetadata(locale: Locale, key: PageKey, path: string, extra?: Metadata): Metadata {
  const { title, description } = dictionaries[locale].seo[key];
  const alternates = pageAlternates(path, locale);
  return {
    title,
    description,
    alternates,
    openGraph: {
      title: `${title} · ${siteConfig.name}`,
      description,
      url: alternates.canonical,
      siteName: siteConfig.name,
      type: "website",
      locale: ogLocale[locale],
    },
    ...extra,
  };
}
