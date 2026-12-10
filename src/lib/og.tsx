import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ImageResponse } from "next/og";
import sharp from "sharp";

/** Shared pieces for the generated link-preview (Open Graph) images. */

export const ogSize = { width: 1200, height: 630 };
/** JPEG keeps previews small: WhatsApp skips images that are too heavy. */
export const ogContentType = "image/jpeg";

export const og = {
  obsidian: "#090A0B",
  graphite: "#17191B",
  gold: "#B89A68",
  ivory: "#E8E5DF",
  muted: "#888888",
};

const fontDir = join(process.cwd(), "src", "assets", "og");

/** Cormorant Garamond for headings, Manrope for labels (both OFL). */
export async function loadOgFonts() {
  const [display, displayItalic, sans, sansSemi] = await Promise.all([
    readFile(join(fontDir, "cormorant-garamond-latin-500-normal.woff")),
    readFile(join(fontDir, "cormorant-garamond-latin-500-italic.woff")),
    readFile(join(fontDir, "manrope-latin-400-normal.woff")),
    readFile(join(fontDir, "manrope-latin-600-normal.woff")),
  ]);
  return [
    { name: "Cormorant", data: display, weight: 500 as const, style: "normal" as const },
    { name: "Cormorant", data: displayItalic, weight: 500 as const, style: "italic" as const },
    { name: "Manrope", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Manrope", data: sansSemi, weight: 600 as const, style: "normal" as const },
  ];
}

/**
 * Reads an image from /public and returns it as a data URL the OG renderer
 * understands (it cannot decode WebP). Transparent images stay PNG.
 */
export async function publicImageDataUrl(publicPath: string, width: number) {
  const file = join(process.cwd(), "public", publicPath.replace(/^\//, ""));
  const image = sharp(await readFile(file)).resize({ width, withoutEnlargement: true });
  const { hasAlpha } = await image.metadata();
  const buffer = hasAlpha
    ? await image.png({ compressionLevel: 9 }).toBuffer()
    : await image.jpeg({ quality: 82 }).toBuffer();
  return `data:image/${hasAlpha ? "png" : "jpeg"};base64,${buffer.toString("base64")}`;
}

/** "KaEL MOTORS" wordmark, matching the site header. */
export function OgWordmark({ scale = 1 }: { scale?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 14 * scale }}>
      <span style={{ fontFamily: "Cormorant", fontSize: 40 * scale, color: og.ivory, letterSpacing: 1 }}>
        Ka<span style={{ color: og.gold }}>E</span>L
      </span>
      <span
        style={{
          fontFamily: "Manrope",
          fontWeight: 600,
          fontSize: 15 * scale,
          letterSpacing: 6 * scale,
          color: og.muted,
        }}
      >
        MOTORS
      </span>
    </div>
  );
}

/** Converts the rendered PNG to a compact JPEG (about 100 KB instead of ~800 KB). */
export async function toJpeg(image: ImageResponse): Promise<Uint8Array<ArrayBuffer>> {
  const png = Buffer.from(await image.arrayBuffer());
  const jpeg = await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Uint8Array(jpeg);
}
