import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const pages = ["", "/collection", "/trade-in", "/about", "/contact"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const cars = vehicles.map((v) => ({
    url: `${base}/cars/${v.slug}`,
    lastModified: v.listedAt,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  return [...pages, ...cars];
}
