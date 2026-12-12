import { ImageResponse } from "next/og";
import { getVehicleBySlug, vehicles } from "@/data/vehicles";
import { dictionaries, type Locale } from "@/i18n/dictionary";
import { isLocale } from "@/i18n/paths";
import { formatMileage, formatRupiah } from "@/lib/formatCurrency";
import { siteConfig } from "@/config/site";
import { toJpeg, loadOgFonts, og, ogContentType, ogSize, OgWordmark, publicImageDataUrl } from "@/lib/og";

export const alt = `Vehicle at ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

/** Per-car link preview: cover photo with name, key facts and price. */
export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  return new Response(await render(slug, isLocale(lang) ? lang : "en"), { headers: { "Content-Type": contentType } });
}

/** Rendered once per car at build time and cached. */
async function render(slug: string, locale: Locale): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  const t = dictionaries[locale];
  const vehicle = getVehicleBySlug(slug);
  const fonts = await loadOgFonts();

  if (!vehicle) {
    const empty = new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: og.obsidian }}>
          <OgWordmark scale={1.6} />
        </div>
      ),
      { ...size, fonts },
    );
    return toJpeg(empty);
  }

  const photo = await publicImageDataUrl(vehicle.images[0], 1100);
  const sold = vehicle.status === "sold";
  const facts = [String(vehicle.year), formatMileage(vehicle.mileage), t.vehicle.transmissionValue[vehicle.transmission]];

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: og.obsidian }}>
        {/* Photo, right side, fading into the dark panel */}
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
        <img
          src={photo}
          alt=""
          width={760}
          height={630}
          style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, objectFit: "cover", filter: sold ? "grayscale(0.7)" : "none" }}
        />
        <div
          style={{
            position: "absolute",
            left: 440,
            top: 0,
            width: 360,
            height: 630,
            display: "flex",
            background: `linear-gradient(90deg, ${og.obsidian} 0%, rgba(9,10,11,0.75) 40%, rgba(9,10,11,0) 100%)`,
          }}
        />

        {/* Copy */}
        <div style={{ display: "flex", flexDirection: "column", padding: "60px 64px", width: 600, height: "100%" }}>
          <OgWordmark scale={0.8} />

          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
            <div style={{ display: "flex", fontFamily: "Manrope", fontWeight: 600, fontSize: 18, letterSpacing: 5, color: og.gold }}>
              {vehicle.brand.toUpperCase()}
            </div>
            <div style={{ display: "flex", marginTop: 14, fontFamily: "Cormorant", fontSize: vehicle.model.length > 16 ? 58 : 72, lineHeight: 1, color: og.ivory }}>
              {vehicle.model}
            </div>
            {vehicle.variant && (
              <div style={{ display: "flex", marginTop: 10, fontFamily: "Cormorant", fontSize: 34, color: og.muted }}>{vehicle.variant}</div>
            )}
            <div style={{ display: "flex", gap: 18, marginTop: 26, fontFamily: "Manrope", fontSize: 21, color: "rgba(232,229,223,0.7)" }}>
              {facts.map((fact, i) => (
                <span key={fact} style={{ display: "flex", gap: 18 }}>
                  {i > 0 && <span style={{ color: og.gold }}>·</span>}
                  {fact}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", width: 56, height: 2, marginTop: 34, background: og.gold }} />
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontFamily: "Cormorant",
                fontStyle: vehicle.price === null || sold ? "italic" : "normal",
                fontSize: 50,
                color: sold ? og.muted : og.ivory,
              }}
            >
              {sold ? t.vehicle.status.sold : formatRupiah(vehicle.price, t.vehicle.priceOnRequest)}
            </div>
          </div>
        </div>

        {vehicle.demo && (
          <div
            style={{
              position: "absolute",
              right: 28,
              top: 28,
              display: "flex",
              padding: "8px 14px",
              background: "rgba(9,10,11,0.75)",
              fontFamily: "Manrope",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: 3,
              color: "rgba(232,229,223,0.7)",
            }}
          >
            {t.vehicle.demo.toUpperCase()}
          </div>
        )}
      </div>
    ),
    { ...size, fonts },
  );
  return toJpeg(image);
}
