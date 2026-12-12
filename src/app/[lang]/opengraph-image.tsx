import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { dictionaries, locales, type Locale } from "@/i18n/dictionary";
import { isLocale } from "@/i18n/paths";
import { toJpeg, loadOgFonts, og, ogContentType, ogSize, OgWordmark, publicImageDataUrl } from "@/lib/og";

export const alt = `${siteConfig.name}. ${siteConfig.tagline}`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const size = ogSize;
export const contentType = ogContentType;

/** Default link preview: the AE86 in the dark showroom with the tagline. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return new Response(await render(isLocale(lang) ? lang : "en"), { headers: { "Content-Type": contentType } });
}

/** Rendered once at build time and cached. */
async function render(locale: Locale): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  const t = dictionaries[locale];
  const [fonts, car] = await Promise.all([loadOgFonts(), publicImageDataUrl(siteConfig.media.heroCar.src, 1400)]);

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: `radial-gradient(ellipse 70% 80% at 72% 60%, #2a2d30 0%, #141618 50%, ${og.obsidian} 100%)`,
        }}
      >
        {/* Car, bottom right */}
        <div
          style={{
            position: "absolute",
            right: -90,
            bottom: 70,
            width: 660,
            height: 365,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 60,
              right: 60,
              bottom: -6,
              height: 70,
              borderRadius: "50%",
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
          <img src={car} alt="" width={660} height={365} style={{ objectFit: "contain", objectPosition: "bottom" }} />
        </div>

        {/* Copy, left */}
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: 660 }}>
          <OgWordmark />
          <div style={{ display: "flex", marginTop: 86, width: 56, height: 2, background: og.gold }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontFamily: "Cormorant",
              fontSize: 74,
              lineHeight: 1,
              color: og.ivory,
              letterSpacing: 1,
            }}
          >
            <span>EVERY CAR</span>
            <span>HAS A STORY.</span>
          </div>
          <div style={{ display: "flex", marginTop: 30, fontFamily: "Manrope", fontSize: 24, color: og.muted, lineHeight: 1.4 }}>
            {locale === "id" ? t.hero.support.split(". ")[0] + "." : siteConfig.positioning}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 72,
            bottom: 56,
            display: "flex",
            fontFamily: "Manrope",
            fontWeight: 600,
            fontSize: 15,
            letterSpacing: 4,
            color: og.gold,
          }}
        >
          {t.seo.ogStrap}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
  return toJpeg(image);
}
