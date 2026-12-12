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
  /**
   * Used for absolute URLs (link previews, sitemap, structured data).
   * Set NEXT_PUBLIC_SITE_URL to the final domain, e.g. "https://kaelmotors.com".
   * Without it, Vercel's production domain is used automatically.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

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
     * Hero photo of the Toyota AE86 Trueno, used on the homepage (full screen)
     * and in the intro. A landscape photo (16:9) with the car near the middle
     * works best. Update width/height to the new file's pixel size, and use a
     * new file name when replacing it so caches pick it up.
     */
    heroCar: {
      src: "/images/ae86-trueno-road-dusk.webp",
      width: 2400,
      height: 1350,
      /** Large word set in front of the photo. */
      word: "Trueno",
      /** Where the car sits in the photo (x y), kept in frame when the photo is cropped. */
      focus: "49% 56%",
      /** Same value in the intro and the hero so the photo downloads once. */
      sizes: "100vw",
      /** Source of the current photo (CC0 public domain, no attribution required). */
      source: "https://commons.wikimedia.org/wiki/File:Toyota_Sprinter_Trueno_AE86_3_door_%22Initial_D_replica%22.jpg",
    },
    /** White-and-black AE86 used on the link-preview card (reads better on a dark card). */
    ogCar: "/images/ae86-trueno.webp",
  },
} as const;

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/collection", key: "collection" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;
