import type { NextConfig } from "next";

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
