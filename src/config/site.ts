/**
 * Central site configuration.
 *
 * Every contact detail and media asset path lives here so the owner can
 * update the website without touching any component.
 */

export type LocalizedText = { en: string; id: string };

export const siteConfig = {
  name: "KaEL Motors",
  wordmark: "KaEL MOTORS",
  tagline: "Every Car Has a Story.",
  positioning: "From everyday drives to timeless classics.",
  /** Used for absolute URLs in metadata. Set NEXT_PUBLIC_SITE_URL on Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    /**
     * WhatsApp number in international format, digits only (no "+", spaces or dashes).
     * This is the number used by every WhatsApp button on the site.
     */
    whatsappNumber: "6281234544385",
    whatsappDisplay: "+62 812-3454-4385",

    /** Phone line for the tel: link. Currently the same line as WhatsApp. */
    phone: "+6281234544385",
    phoneDisplay: "+62 812-3454-4385",

    instagramUrl: "https://www.instagram.com/hanimahendraputra/",
    instagramHandle: "@hanimahendraputra",

    /**
     * PLACEHOLDER: showroom address is not published yet.
     * Replace `null` with the address string and (optionally) a Google Maps link.
     */
    address: null as string | null,
    mapsUrl: null as string | null,

    /**
     * PLACEHOLDER: business hours are not published yet.
     * Example: { en: "Mon–Sat · 09.00–17.00", id: "Sen–Sab · 09.00–17.00" }
     */
    businessHours: null as LocalizedText | null,
  },

  media: {
    /**
     * Teaser video for the homepage "cinematic showcase" section.
     * Place an optimized MP4 (H.264, ~1080p, < 8 MB) in /public/videos and set the path,
     * e.g. "/videos/kael-teaser.mp4". While `null`, the poster image is shown instead.
     */
    teaserVideo: null as string | null,
    /** Optional lighter version for mobile, e.g. "/videos/kael-teaser-720.mp4". */
    teaserVideoMobile: null as string | null,
    /** Poster shown before the video plays, and as the fallback when no video exists. */
    teaserPoster: "/images/teaser-poster.svg",

    /**
     * Licensed Toyota AE86 GLB model, e.g. "/models/ae86.glb".
     * While `null`, the site renders the built-in procedural AE86 (see README).
     */
    ae86Model: null as string | null,
    /**
     * How to fit a replacement GLB into the scene. The procedural model is 4.2 m long,
     * faces +X and sits on y = 0. Tweak these until the GLB matches.
     * Wheel objects are found by name (`wheelPattern`) and spun around `wheelAxis`.
     * Front wheels are the ones with a positive X position after `rotationY` is applied.
     */
    ae86ModelOptions: {
      scale: 1,
      rotationY: 0,
      positionY: 0,
      wheelPattern: "wheel",
      wheelAxis: "z" as "x" | "y" | "z",
    },
    /** Static image shown while 3D loads or when WebGL is unavailable. */
    ae86Fallback: "/images/ae86-silhouette.svg",
  },
} as const;

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/collection", key: "collection" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;
