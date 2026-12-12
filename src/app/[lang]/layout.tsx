import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { dictionaries, locales } from "@/i18n/dictionary";
import { LocaleProvider } from "@/i18n/locale-store";
import { isLocale, LOCALE_STORAGE_KEY, ogLocale, pageAlternates } from "@/i18n/paths";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Providers } from "@/components/providers/Providers";
import { CompareTray } from "@/components/compare/CompareTray";
import { ClickTracker } from "@/components/analytics/ClickTracker";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/seo/JsonLd";
import { dealerJsonLd } from "@/lib/structuredData";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  // Variable font: one file per style covers every weight used (400 text, 500 wordmark).
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  // Variable font: a single file for 400–600.
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const seo = dictionaries[locale].seo;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: seo.home.title, template: `%s · ${siteConfig.name}` },
    description: seo.home.description,
    alternates: pageAlternates("/", locale),
    openGraph: {
      title: seo.home.title,
      description: seo.home.description,
      siteName: siteConfig.name,
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#090A0B",
  colorScheme: "dark",
};

/**
 * Runs before first paint:
 * - hides the cinematic intro if it was already seen this session (or reduced motion is on)
 * - sends visitors who picked a language with the toggle to that language's URL.
 *   A first visit to the homepage from an Indonesian browser goes to /id.
 *   Search engines never get redirected: they index both URLs via hreflang.
 */
const bootScript = `try{var d=document.documentElement;if(sessionStorage.getItem('kael-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','seen')}var p=location.pathname,isId=p==='/id'||p.indexOf('/id/')===0,s=localStorage.getItem('${LOCALE_STORAGE_KEY}'),w=s==='en'||s==='id'?s:(p==='/'&&(navigator.language||'').toLowerCase().indexOf('id')===0?'id':null);if(w==='id'&&!isId){location.replace('/id'+(p==='/'?'':p)+location.search+location.hash)}else if(w==='en'&&isId){location.replace((p.slice(3)||'/')+location.search+location.hash)}}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <html lang={lang} suppressHydrationWarning className={`${cormorant.variable} ${manrope.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`[data-intro-overlay]{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-obsidian text-ivory">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:text-obsidian"
        >
          {t.common.skipToContent}
        </a>
        <LocaleProvider locale={lang}>
          <Providers>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <FloatingWhatsApp />
            <Suspense fallback={null}>
              <CompareTray />
            </Suspense>
            <ClickTracker />
          </Providers>
        </LocaleProvider>
        <JsonLd data={dealerJsonLd(lang)} />
        {/* Only on Vercel, where the /_vercel/insights endpoints exist. */}
        {process.env.VERCEL && (
          <Suspense fallback={null}>
            <Analytics />
            <SpeedInsights />
          </Suspense>
        )}
      </body>
    </html>
  );
}
