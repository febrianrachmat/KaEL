import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { locales } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/paths";

/** Every page in English and Indonesian, each listing its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const abs = (path: string) => `${base}${path === "/" ? "" : path}`;
  const entry = (path: string, priority: number, lastModified?: string) => {
    const languages = Object.fromEntries(locales.map((l) => [l, abs(localizePath(path, l))]));
    return locales.map((locale) => ({
      url: abs(localizePath(path, locale)),
      ...(lastModified && { lastModified }),
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages },
    }));
  };
  const pages = ["/", "/collection", "/trade-in", "/about", "/contact"].flatMap((path) =>
    entry(path, path === "/" ? 1 : 0.8),
  );
  const cars = vehicles.flatMap((v) => entry(`/cars/${v.slug}`, 0.6, v.listedAt));
  return [...pages, ...cars];
}
