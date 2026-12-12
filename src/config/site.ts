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
     * Hero photo of the Toyota AE86 Trueno, used on the homepage and in the intro.
     * Use a cut-out (transparent background) PNG or WebP, 3/4 front view.
     * Update width/height to the new file's pixel size when replacing it.
     */
    heroCar: {
      src: "/images/ae86-trueno-gt-apex.webp",
      width: 2400,
      height: 1303,
      /** Large word set behind the car in the hero. */
      word: "Trueno",
      /**
       * Small white silhouette with the same outline (alpha only), used to clip
       * the intro's light sweep to the car. Regenerate it when replacing the
       * photo: resize to 1000px wide and keep only the alpha channel.
       */
      mask: "/images/ae86-trueno-gt-apex-mask.webp",
      /** Same value in the intro and the hero so the photo downloads once. */
      sizes: "(min-width: 1200px) 1100px, 100vw",
      /** Source of the current photo (CC0 public domain, no attribution required). */
      source: "https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Sprinter_Trueno_3door_GT_APEX_(No.67)_(23101509432).jpg",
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
