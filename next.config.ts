import type { NextConfig } from "next";
import { vehicles } from "./src/data/vehicles";

/**
 * Car slugs that exist. Any other /cars/<slug> is sent to the 404 route
 * before rendering starts, so it answers with a real 404 status instead of
 * a 200 page that only looks like "not found".
 */
const knownCars = vehicles.map((v) => v.slug.replace(/[^a-z0-9-]/g, "")).join("|");
const unknownCar = `:slug((?!(?:${knownCars})$)[^/]+)`;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  /**
   * English pages have no URL prefix but live under app/[lang] as /en/...
   * Indonesian pages are served as-is from /id/... . Static files, Next.js
   * internals and the sitemap/robots files are left alone.
   */
  async rewrites() {
    return {
      beforeFiles: [
        { source: `/cars/${unknownCar}`, destination: "/en/404" },
        { source: `/id/cars/${unknownCar}`, destination: "/id/404" },
        { source: "/", destination: "/en" },
        {
          source:
            "/:path((?!en(?:/|$)|id(?:/|$)|_next/|_vercel/|images/|videos/|icon\\.svg$|favicon\\.ico$|sitemap\\.xml$|robots\\.txt$).+)",
          destination: "/en/:path",
        },
      ],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
