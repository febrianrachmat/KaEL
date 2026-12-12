import { locales, type Locale } from "./dictionary";

/**
 * URL scheme
 * - English (default) has no prefix: /collection, /cars/toyota-...
 * - Indonesian lives under /id:     /id/collection, /id/cars/toyota-...
 * Internally English pages are served from /en/... through a rewrite in
 * next.config.ts, so every page sits under app/[lang].
 */

export const defaultLocale: Locale = "en";
export const LOCALE_STORAGE_KEY = "kael-lang";

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** "/collection?x=1" + "id" -> "/id/collection?x=1". Leaves external and already-prefixed links alone. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = stripLocale(path).path;
  if (locale === defaultLocale) return bare;
  const i = bare.search(/[?#]/);
  const pathname = i === -1 ? bare : bare.slice(0, i);
  const rest = i === -1 ? "" : bare.slice(i);
  return `/${locale}${pathname === "/" ? "" : pathname}${rest}`;
}

/**
 * "/id/collection" -> { locale: "id", path: "/collection" }; "/about" -> { locale: "en", path: "/about" }.
 * Internal English paths (/en/...) are treated like unprefixed ones.
 */
export function stripLocale(path: string): { locale: Locale; path: string } {
  const match = path.match(/^\/([a-z]{2})(?=$|[/?#])/);
  if (!match || !isLocale(match[1])) return { locale: defaultLocale, path };
  const rest = path.slice(match[0].length);
  return { locale: match[1], path: rest.startsWith("/") ? rest : `/${rest}` };
}

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { en: "en_US", id: "id_ID" };

/** canonical + hreflang links for a page, given its unprefixed path. */
export function pageAlternates(path: string, locale: Locale) {
  return {
    canonical: localizePath(path, locale),
    languages: {
      en: localizePath(path, "en"),
      id: localizePath(path, "id"),
      "x-default": localizePath(path, defaultLocale),
    },
  };
}

/** Whether a nav link points at the current page, whatever the language prefix. */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  const path = stripLocale(pathname).path;
  return href === "/" ? path === "/" : path.startsWith(href);
}
