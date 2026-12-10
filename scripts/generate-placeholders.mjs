/**
 * Generates the one SVG illustration still used on the site: the video
 * poster (teaser-poster.svg), shown until a teaser video is added.
 *
 *   node scripts/generate-placeholders.mjs
 *
 * All other images are real photos (see src/data/photoCredits.ts).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p) => join(root, "public", "images", p);
const f = (n) => Math.round(n * 10) / 10;

function svg(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${content}</svg>\n`;
}

function write(path, content) {
  mkdirSync(dirname(out(path)), { recursive: true });
  writeFileSync(out(path), content);
}

/* Teaser poster: headlights in the dark, light streaks, road perspective. */
write(
  "teaser-poster.svg",
  svg(`<defs>
    <radialGradient id="h" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fffaf0"/>
      <stop offset="0.18" stop-color="#f3e3bf" stop-opacity="0.9"/>
      <stop offset="0.5" stop-color="#b89a68" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#b89a68" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="flare" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b89a68" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#f4e6c6" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#b89a68" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#090a0b"/>
      <stop offset="1" stop-color="#15171a"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="#060708"/>
  <polygon points="620,560 980,560 1600,1000 0,1000" fill="url(#road)"/>
  ${Array.from({ length: 6 }, (_, i) => {
    const t = i / 6;
    const y = 580 + t * t * 420;
    const w = 6 + t * 30;
    return `<rect x="${f(800 - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(10 + t * 60)}" fill="#b89a68" fill-opacity="${(0.12 + t * 0.2).toFixed(2)}"/>`;
  }).join("")}
  <rect x="0" y="476" width="1600" height="8" fill="url(#flare)"/>
  <rect x="200" y="472" width="1200" height="2" fill="url(#flare)"/>
  <circle cx="590" cy="480" r="190" fill="url(#h)"/>
  <circle cx="1010" cy="480" r="190" fill="url(#h)"/>
  <circle cx="590" cy="480" r="26" fill="#fffdf6"/>
  <circle cx="1010" cy="480" r="26" fill="#fffdf6"/>`),
);

console.log("Generated teaser-poster.svg.");
