import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { HtmlLang } from "@/components/layout/HtmlLang";
import { Suspense } from "react";
import { Providers } from "@/components/providers/Providers";
import { CompareTray } from "@/components/compare/CompareTray";
import { JsonLd } from "@/components/seo/JsonLd";
import { dealerJsonLd } from "@/lib/structuredData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.positioning} A premium multi-segment showroom for daily cars, classics, sports and luxury automobiles.`,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#090A0B",
  colorScheme: "dark",
};

/**
 * Runs before first paint:
 * - hides the cinematic intro if it was already seen this session (or reduced motion is on)
 * - applies the stored language to <html lang>
 */
const bootScript = `try{var d=document.documentElement;if(sessionStorage.getItem('kael-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','seen')}var l=localStorage.getItem('kael-lang');d.lang=(l==='en'||l==='id')?l:((navigator.language||'').toLowerCase().indexOf('id')===0?'id':'en')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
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
          Skip to content
        </a>
        <Providers>
          <HtmlLang />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <Suspense fallback={null}>
            <CompareTray />
          </Suspense>
        </Providers>
        <JsonLd data={dealerJsonLd()} />
      </body>
    </html>
  );
}
