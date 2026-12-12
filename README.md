# KaEL Motors

**Every Car Has a Story.** A premium, frontend-only showroom website for a
multi-segment used car dealer, built around its signature Toyota AE86 Trueno.

There is no backend, database, login or checkout. Every inquiry goes to WhatsApp.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Motion (Framer Motion), GSAP + ScrollTrigger |
| Icons | Lucide |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (includes React Compiler rules) |
| `npm run typecheck` | Generates route types, then runs `tsc --noEmit` |

### Deploying to Vercel

Import the repository in Vercel and keep the defaults (framework: Next.js).
Set one environment variable so link previews, structured data and the sitemap
use the real domain:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Without it, the site falls back to Vercel's production domain
(`VERCEL_PROJECT_PRODUCTION_URL`), so previews still work on `*.vercel.app`.
Redeploy after changing it.

After deploying, check a car link with the
[Rich Results Test](https://search.google.com/test/rich-results) and paste it
in WhatsApp to see the preview. WhatsApp caches previews per URL for a while.

## Pages

| Route | Content |
|---|---|
| `/` | Cinematic intro (once per session), AE86 photo hero, video teaser, featured cars, categories, brand story, trade-in invitation, WhatsApp CTA |
| `/collection` | Search, category, price, year, transmission and availability filters, sorting, quick view. Filters live in the URL, e.g. `/collection?category=classic` |
| `/cars/[slug]` | Gallery, specifications, condition, features, related cars, WhatsApp inquiry, add to compare, trade-in shortcut |
| `/about` | Brand introduction, philosophy and approach |
| `/contact` | WhatsApp, phone, Instagram, location and hours |
| `/compare` | 2–3 selected cars side by side (not indexed by search engines) |
| `/trade-in` | Trade-in steps and a form that prepares a WhatsApp message. `?car=<slug>` preselects the car of interest |
| `/credits` | Photographer, licence and source of every photo |

The site is bilingual (English / Bahasa Indonesia), and each language has its
own URLs so both are indexed by search engines:

| English | Bahasa Indonesia |
|---|---|
| `/` | `/id` |
| `/collection` | `/id/collection` |
| `/cars/<slug>` | `/id/cars/<slug>` |

- Every page is pre-rendered in both languages with its own `<html lang>`,
  title, description, canonical URL, `hreflang` alternates and link-preview
  image. The sitemap lists both versions of every page.
- All routes live under `src/app/[lang]`. English URLs have no prefix: a
  rewrite in `next.config.ts` serves them from `/en/...` internally. Path
  helpers are in `src/i18n/paths.ts`; use `@/components/ui/LocaleLink`
  instead of `next/link` so links keep the visitor's language.
- The EN | ID toggle links to the same page in the other language and keeps
  filters and scroll position. The choice is remembered: a later visit to the
  other language's URL switches back to it. A first visit to the homepage from
  an Indonesian browser goes to `/id`. Search engines are never redirected.
- Headlines and the tagline stay in English in both languages.

## Content customisation

### Contact details: `src/config/site.ts`

Everything contact-related is in one place:

| Field | Current value |
|---|---|
| `contact.whatsappNumber` | `6281234544385` (digits only, used for every WhatsApp link) |
| `contact.phone` | `+6281234544385` (same line as WhatsApp) |
| `contact.instagramUrl` | `https://www.instagram.com/hanimahendraputra/` |
| `contact.address` | `null` → shows "Showroom address coming soon" |
| `contact.mapsUrl` | `null` |
| `contact.businessHours` | `null` → shows "Business hours to be announced" |

Example once the showroom is ready:

```ts
address: "Jl. Example No. 1, Jakarta",
mapsUrl: "https://maps.google.com/?q=...",
businessHours: { en: "Mon–Sat · 09.00–17.00", id: "Sen–Sab · 09.00–17.00" },
```

### Vehicles: `src/data/vehicles.ts`

All inventory is a typed array. **The 15 cars included are demo listings**
(`demo: true`), labelled as such on the site. They are not real stock.

To add a car, copy an entry and edit it:

```ts
{
  id: "v016",
  slug: "toyota-corolla-altis-2019",      // URL: /cars/toyota-corolla-altis-2019
  brand: "Toyota",
  model: "Corolla Altis",
  variant: "1.8 V",                        // optional
  year: 2019,
  price: 255_000_000,                      // Rupiah. null = "Price on request"
  mileage: 58_000,                         // km
  transmission: "automatic",               // "automatic" | "manual"
  fuel: "petrol",                          // "petrol" | "diesel" | "hybrid" | "electric"
  category: "sedan",                       // daily | city | suv-mpv | sedan | sports | classic | luxury | collectible
  exteriorColor: { en: "Silver", id: "Silver" },
  condition: { en: "…", id: "…" },
  description: { en: "…", id: "…" },
  features: [{ en: "Cruise control", id: "Cruise control" }],
  images: ["/images/vehicles/corolla-1.jpg", "/images/vehicles/corolla-2.jpg"],
  status: "available",                     // or "sold"
  featured: true,                          // shows on the homepage (first 6)
  listedAt: "2026-12-10",                  // used by "Newest arrivals"
}
```

- Remove a car by deleting its entry. Mark it sold with `status: "sold"`.
- Remove `demo: true` from real listings. When no demo cars remain, also
  update `footer.demoNote` in `src/i18n/dictionary.ts`.

### Copy and translations: `src/i18n/dictionary.ts`

Every visible sentence is here, in `en` and `id`. Headlines are shared by both languages.

## Replacing placeholder assets

### Vehicle photos

The demo cars use **real photos of the same models from Wikimedia Commons**
(CC0, CC BY or CC BY-SA), cropped to 16:10 and saved as WebP in
`public/images/vehicles/{slug}-{n}.webp`. They are illustrative: they are not
photos of cars KaEL owns, which is why every listing is marked "Demo listing".

Photos under CC BY / CC BY-SA **must keep their credit**. Credits live in
`src/data/photoCredits.ts` and are shown under each gallery image and on the
`/credits` page (linked in the footer). Keep that file in sync if you change
photos.

To use your own stock photos:

1. Export JPG or WebP, landscape 16:10, about 1920 px wide.
2. Save them as `public/images/vehicles/{slug}-1.webp`, `-2.webp`, … (1 is the cover).
3. In `src/data/vehicles.ts` set `images: img("{slug}", <number of photos>)`.
4. Remove the old entries from `src/data/photoCredits.ts` (your own photos need no credit).

Photos are optimised automatically by `next/image` (responsive sizes, AVIF/WebP).

Category tiles reuse one inventory photo each (`src/data/categories.ts`).
The brand story (homepage philosophy section) and the About page use CC0 photos
of an AE86 Corolla Levin: `story-ae86-interior.webp` and `about-ae86-detail.webp`.
The only remaining illustration is `teaser-poster.svg` (video poster), generated
by `scripts/generate-placeholders.mjs`.

Number plates in the vehicle photos are blurred. When adding a photo with a
readable plate, blur it before publishing (and mention the change in the
credits, as CC BY-SA requires).

### Teaser video

1. Add an MP4 to `public/videos/` (H.264, 1080p, 8–20 s, no audio, under 8 MB).
2. Set `media.teaserVideo` in `src/config/site.ts`, e.g. `"/videos/kael-teaser.mp4"`.
3. Optional: a 720p file for phones in `media.teaserVideoMobile`.

The video is muted, inline, looping and only plays while visible. Visitors with
reduced motion or data saver see the poster instead.

### Hero photo (Toyota AE86)

The homepage hero and the intro use a real photo of a black Toyota AE86
Sprinter Trueno GT-APEX: `public/images/ae86-trueno-gt-apex.webp`
(2400 × 1303, transparent background). The background was removed, the
windows were darkened, the number plate was blurred and the photo was graded
darker and slightly warmer to sit in the dark studio.

Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Toyota_E-AE86_Sprinter_Trueno_3door_GT_APEX_(No.67)_(23101509432).jpg),
released as **CC0 (public domain)**, so it can be used commercially without
attribution.

The white-and-black Trueno (`ae86-trueno.webp`) is still used on the link
preview card, where it reads better on a dark background.

To use your own photo:

1. Cut the car out (transparent PNG/WebP), 3/4 front view. About 2400 px wide.
2. Save it in `public/images/` under a new file name (so caches pick it up) and
   update `media.heroCar` in `src/config/site.ts` (`src`, `width`, `height`,
   `mask`). The word behind the car is `media.heroCar.word`.
3. Regenerate the mask: the same photo resized to 1000 px wide, white, keeping
   only the alpha channel.
4. The amber indicator glow in the intro is placed for the current photo.
   Adjust `LIGHTS` in `src/components/intro/CinematicIntro.tsx`
   (percent positions inside the image) or remove the entries.

## How the experience works

- **Intro.** Runs once per browser session (`sessionStorage`). In darkness the
  AE86's amber indicators blink on, a studio light reveals the car, then the
  wordmark and tagline appear. It can be skipped by button or Escape, is disabled for reduced motion, and
  is skipped automatically if the page is slow to load.
- **Hero.** A still photo of the AE86 in a dark studio with a warm light
  behind it, the word "Trueno" set large behind the car, four facts about the
  AE86 on either side (under the car on mobile), and the headline with the two
  actions underneath. The car does not move; only the text fades in.
- **Link previews.** Every page shares with a 1200×630 image: a branded AE86
  card for the site (`src/app/[lang]/opengraph-image.tsx`) and, for each car, its
  cover photo with name, year, mileage, gearbox and price or "Sold"
  (`src/app/[lang]/cars/[slug]/opengraph-image.tsx`). They are rendered once at build
  time as small JPEGs (~50–90 KB) because WhatsApp skips heavy images.
- **Structured data.** JSON-LD for the dealer (`AutoDealer`, every page) and
  a breadcrumb on car pages. Real listings also get a `Car` schema with the
  offer (price in IDR, availability). Demo listings are left out on purpose so
  they never appear in Google as cars for sale: set `demo: false` (or remove
  it) when a listing is real stock. Code: `src/lib/structuredData.ts`.
- **Compare.** Every car card and detail page has a Compare button. Up to 3
  cars are kept in `localStorage` on the visitor's device
  (`src/lib/compareStore.ts`); a bar at the bottom of the screen shows the
  selection. `/compare` lines them up and marks the lowest price, lowest
  mileage and newest year, with one WhatsApp message listing every car.
- **Trade-in.** No data is collected or stored. The form on `/trade-in`
  (`src/components/trade-in`) checks the brand/model and year, then opens
  WhatsApp with the details written out; the visitor sends the photos in that
  chat. Wording lives under `tradeIn` and `whatsapp.tradeIn` in the dictionary.
- **Analytics.** Vercel Web Analytics and Speed Insights, loaded only when
  deployed on Vercel. Enable both in the Vercel project (Analytics and Speed
  Insights tabs). A single click listener (`src/components/analytics/ClickTracker.tsx`)
  records WhatsApp, phone, Instagram and Maps clicks with where they happened;
  trade-in submissions, comparisons and language switches are tracked too.
  Event list: `src/lib/analytics.ts`. No personal data is sent. Custom events
  need a Vercel plan that includes them (Pro); page views work on every plan.
- **Accessibility.** Semantic landmarks, skip link, visible focus, labelled
  controls, focus-trapped dialogs, `prefers-reduced-motion` support.

## Project structure

```
src/
  app/[lang]/          every page, in English (/en, served without prefix) and Indonesian (/id)
  app/                 sitemap, robots, icon, global CSS
  components/
    layout/            Navbar, MobileMenu, Footer, LanguageToggle, FloatingWhatsApp
    intro/             CinematicIntro
    hero/              HeroSection
    sections/          VideoShowcase, FeaturedCollection, CategorySection, BrandStory, ContactCTA
    vehicles/          VehicleCard, VehicleGrid, VehicleFilters, VehicleQuickView, VehicleGallery,
                       VehicleSpecifications, VehicleDetail, CollectionView
    pages/             AboutView, ContactView
    ui/                Button, Container, SectionHeading, PageHeader, Select, Reveal, icons
  config/site.ts       contact details and media paths
  data/                vehicles.ts, categories.ts
  i18n/                dictionary (EN/ID), language context, URL helpers, page metadata
  lib/                 whatsapp, formatCurrency, filters, hooks, scroll lock, intro state
  types/vehicle.ts
public/
  images/  videos/
scripts/generate-placeholders.mjs
```
