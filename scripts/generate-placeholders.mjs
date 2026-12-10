/**
 * Generates the editorial SVG placeholder illustrations used by the demo inventory.
 *
 *   node scripts/generate-placeholders.mjs
 *
 * These are illustrations, not photos. Replace them with real photography by
 * dropping files into /public/images/vehicles and updating `images` in
 * src/data/vehicles.ts. See README.md → "Replacing placeholder assets".
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p) => join(root, "public", "images", p);

/* ---------------------------------------------------------------- body specs
 * Car coordinates: x 0 (rear) → 1000 (front), ground at y = 300.
 */
const BODIES = {
  sedan: { top: [[0,222],[12,168],[120,150],[245,142],[365,74],[560,72],[700,142],[925,156],[992,178],[1000,226]], glass: [[262,140],[372,84],[552,82],[680,140]], pillars: [470], wheels: [190,800], r: 60, sill: 248 },
  luxury: { top: [[0,222],[12,165],[110,150],[230,140],[350,70],[580,68],[720,140],[940,152],[994,176],[1000,226]], glass: [[248,138],[358,80],[572,78],[702,138]], pillars: [470], wheels: [185,805], r: 64, sill: 250 },
  coupe: { top: [[0,212],[14,170],[150,152],[330,100],[440,80],[560,84],[700,150],[935,168],[995,188],[1000,214]], glass: [[345,100],[446,88],[552,90],[680,148]], pillars: [520], wheels: [195,790], r: 62, sill: 244 },
  ae86: { top: [[0,214],[6,168],[40,150],[150,132],[330,84],[540,82],[690,148],[930,160],[994,170],[1000,216]], glass: [[160,132],[336,90],[534,88],[676,146]], pillars: [380], wheels: [200,780], r: 58, sill: 244, panda: true },
  hatch: { top: [[0,226],[8,150],[30,110],[110,80],[520,72],[690,140],[925,158],[992,182],[1000,228]], glass: [[40,140],[60,105],[120,88],[512,82],[668,140]], pillars: [300], wheels: [180,810], r: 58, sill: 250 },
  mpv: { top: [[0,230],[6,120],[25,78],[80,60],[590,56],[760,130],[950,152],[994,176],[1000,232]], glass: [[30,128],[42,90],[90,70],[582,66],[736,130]], pillars: [230,420], wheels: [185,800], r: 60, sill: 252 },
  suv: { top: [[0,230],[6,110],[25,70],[90,56],[610,54],[740,118],[955,136],[996,160],[1000,232]], glass: [[30,118],[40,80],[96,66],[602,64],[718,118]], pillars: [240,440], wheels: [195,795], r: 70, sill: 248 },
  roadster: { top: [[0,212],[12,174],[160,160],[600,154],[930,166],[994,184],[1000,214]], glass: [], pillars: [], wheels: [200,795], r: 60, sill: 244, windshield: [[560,156],[618,104],[640,106],[600,156]], headrest: [400,118,34,40] },
  classic: { top: [[0,214],[6,160],[130,150],[250,146],[340,82],[580,80],[670,146],[935,150],[996,162],[1000,216]], glass: [[262,144],[348,90],[574,88],[658,144]], pillars: [470], wheels: [200,790], r: 58, sill: 240 },
};

/* Compress the length so proportions read as real cars (≈3.4 : 1). */
const XS = 0.74;
const LEN = 1000 * XS;
for (const b of Object.values(BODIES)) {
  b.top = b.top.map(([x, y]) => [Math.round(x * XS), y]);
  b.glass = b.glass.map(([x, y]) => [Math.round(x * XS), y]);
  b.pillars = b.pillars.map((x) => Math.round(x * XS));
  if (b.windshield) b.windshield = b.windshield.map(([x, y]) => [Math.round(x * XS), y]);
  if (b.headrest) b.headrest = [Math.round(b.headrest[0] * XS), ...b.headrest.slice(1)];
  b.wheels = b.wheels.map((x) => Math.round(x * XS));
}

/* ----------------------------------------------------------------- helpers */
const f = (n) => Math.round(n * 10) / 10;

/** Catmull-Rom spline through points → SVG cubic segments (smooth body lines). */
function smooth(points) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const t = 0.18;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

function bodyPath(b) {
  const cy = 300 - b.r;
  const ar = b.r + 12;
  const dx = Math.sqrt(ar * ar - (b.sill - cy) ** 2);
  const [rear, front] = [Math.min(...b.wheels), Math.max(...b.wheels)];
  const start = b.top[0];
  let d = `M${start[0]},${start[1]}` + smooth(b.top);
  d += ` L${LEN},${b.sill} L${f(front + dx)},${b.sill}`;
  d += ` A${ar},${ar} 0 1 0 ${f(front - dx)},${b.sill}`;
  d += ` L${f(rear + dx)},${b.sill}`;
  d += ` A${ar},${ar} 0 1 0 ${f(rear - dx)},${b.sill}`;
  d += ` L0,${b.sill} Z`;
  return d;
}

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.max(0, Math.min(255, Math.round(amount >= 0 ? v + (255 - v) * amount : v * (1 + amount)))),
  );
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function wheel(x, cy, r, id) {
  const spokes = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return `<line x1="${x}" y1="${cy}" x2="${f(x + Math.cos(a) * r * 0.6)}" y2="${f(cy + Math.sin(a) * r * 0.6)}" stroke="#2a2c2f" stroke-width="${f(r * 0.13)}" stroke-linecap="round"/>`;
  }).join("");
  return `<g>
    <circle cx="${x}" cy="${cy}" r="${r}" fill="#0b0c0d"/>
    <circle cx="${x}" cy="${cy}" r="${f(r * 0.94)}" fill="none" stroke="#1d1f21" stroke-width="2"/>
    <circle cx="${x}" cy="${cy}" r="${f(r * 0.66)}" fill="url(#rim-${id})"/>
    ${spokes}
    <circle cx="${x}" cy="${cy}" r="${f(r * 0.66)}" fill="none" stroke="#b89a68" stroke-opacity="0.35" stroke-width="1.5"/>
    <circle cx="${x}" cy="${cy}" r="${f(r * 0.12)}" fill="#3a3c3f"/>
  </g>`;
}

/** Car artwork (in car coordinates). */
function car(type, color, id, { lightsOn = false } = {}) {
  const b = BODIES[type];
  const d = bodyPath(b);
  const cy = 300 - b.r;
  const frontTop = b.top[b.top.length - 3];
  const rearTop = b.top[1];
  const glass = b.glass.map((p) => p.join(",")).join(" ");
  const pillars = b.pillars
    .map((x) => `<line x1="${x}" y1="60" x2="${x}" y2="150" stroke="url(#body-${id})" stroke-width="12"/>`)
    .join("");
  const beltY = Math.max(...b.glass.map((p) => p[1])) + 6;
  const panda = b.panda
    ? `<path d="${d}" fill="#0c0d0e" clip-path="url(#lower-${id})"/>`
    : "";
  return `
  <defs>
    <linearGradient id="body-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${shade(color, 0.35)}"/>
      <stop offset="0.45" stop-color="${color}"/>
      <stop offset="1" stop-color="${shade(color, -0.65)}"/>
    </linearGradient>
    <linearGradient id="glass-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a2f35"/>
      <stop offset="0.55" stop-color="#0d1013"/>
      <stop offset="1" stop-color="#1b2025"/>
    </linearGradient>
    <radialGradient id="rim-${id}" cx="0.4" cy="0.35" r="0.8">
      <stop offset="0" stop-color="#d9d6cf"/>
      <stop offset="0.6" stop-color="#7c7f84"/>
      <stop offset="1" stop-color="#3b3d40"/>
    </radialGradient>
    <clipPath id="clip-${id}"><path d="${d}"/></clipPath>
    <clipPath id="lower-${id}"><rect x="-10" y="${b.sill - 34}" width="${LEN + 20}" height="80"/></clipPath>
  </defs>
  ${b.headrest ? `<rect x="${b.headrest[0]}" y="${b.headrest[1]}" width="${b.headrest[2]}" height="${b.headrest[3]}" rx="10" fill="#141517"/>` : ""}
  ${b.windshield ? `<polygon points="${b.windshield.map((p) => p.join(",")).join(" ")}" fill="url(#glass-${id})" stroke="#efe9dc" stroke-opacity="0.4" stroke-width="2"/>` : ""}
  <path d="${d}" fill="url(#body-${id})"/>
  ${panda}
  <g clip-path="url(#clip-${id})">
    ${glass ? `<polygon points="${glass}" fill="url(#glass-${id})"/>` : ""}
    ${pillars}
    <line x1="0" y1="${beltY}" x2="${LEN}" y2="${beltY}" stroke="#000" stroke-opacity="0.35" stroke-width="2"/>
    <line x1="0" y1="${b.sill - 26}" x2="${LEN}" y2="${b.sill - 26}" stroke="#fff" stroke-opacity="0.06" stroke-width="2"/>
  </g>
  <path d="M${b.top[0][0]},${b.top[0][1]}${smooth(b.top)}" fill="none" stroke="#efe9dc" stroke-opacity="0.55" stroke-width="2.2"/>
  <ellipse cx="${frontTop[0] + 38}" cy="${frontTop[1] + 18}" rx="20" ry="7" fill="${lightsOn ? "#fff6dc" : "#d8d3c6"}" ${lightsOn ? 'filter="url(#glow)"' : 'fill-opacity="0.75"'}/>
  <rect x="${rearTop[0] - 6}" y="${rearTop[1] + 14}" width="16" height="12" fill="#7a1d1d"/>
  ${b.wheels.map((x, i) => wheel(x, cy, b.r, `${id}`)).join("")}`;
}

function sceneDefs(id, tint) {
  return `<defs>
    <radialGradient id="bg-${id}" cx="0.5" cy="0.42" r="0.75">
      <stop offset="0" stop-color="#26292c"/>
      <stop offset="0.55" stop-color="#141618"/>
      <stop offset="1" stop-color="#090a0b"/>
    </radialGradient>
    <linearGradient id="floor-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a1c1e"/>
      <stop offset="1" stop-color="#090a0b"/>
    </linearGradient>
    <radialGradient id="spot-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${tint}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${tint}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="shadow-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
      <feGaussianBlur stdDeviation="6" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
}

const label = (text) =>
  `<text x="64" y="940" fill="#e8e5df" fill-opacity="0.28" font-family="Manrope, Arial, sans-serif" font-size="18" letter-spacing="6">${text}</text>`;

function svg(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${content}</svg>\n`;
}

/** Studio side profile. */
function profile(type, color, id, caption) {
  const s = 1.5;
  const tx = (1600 - LEN * s) / 2;
  const ty = 760 - 300 * s;
  return svg(`${sceneDefs(id, "#e8dcc2")}
  <rect width="1600" height="1000" fill="url(#bg-${id})"/>
  <rect y="760" width="1600" height="240" fill="url(#floor-${id})"/>
  <ellipse cx="800" cy="420" rx="900" ry="560" fill="url(#spot-${id})"/>
  <line x1="0" y1="760" x2="1600" y2="760" stroke="#e8e5df" stroke-opacity="0.08"/>
  <ellipse cx="800" cy="768" rx="620" ry="36" fill="url(#shadow-${id})"/>
  <g transform="translate(${f(tx)} ${f(ty)}) scale(${s})">${car(type, color, id)}</g>
  ${label(caption)}`);
}

/** Night scene, mirrored, lights on, light streaks. */
function night(type, color, id, caption) {
  const s = 1.4;
  const tx = 1600 - (1600 - LEN * s) / 2;
  const ty = 780 - 300 * s;
  const streaks = Array.from({ length: 7 }, (_, i) => {
    const y = 180 + i * 70;
    return `<line x1="0" y1="${y}" x2="1600" y2="${y - 120}" stroke="#b89a68" stroke-opacity="${(0.05 + (i % 3) * 0.03).toFixed(2)}" stroke-width="${1 + (i % 2)}"/>`;
  }).join("");
  return svg(`${sceneDefs(id, "#b89a68")}
  <rect width="1600" height="1000" fill="#07080a"/>
  ${streaks}
  <ellipse cx="420" cy="560" rx="900" ry="520" fill="url(#spot-${id})"/>
  <rect y="780" width="1600" height="220" fill="#0b0c0e"/>
  <ellipse cx="800" cy="788" rx="580" ry="32" fill="url(#shadow-${id})"/>
  <g transform="translate(${f(tx)} ${f(ty)}) scale(${-s} ${s})">${car(type, color, id, { lightsOn: true })}</g>
  ${label(caption)}`);
}

/** Detail crop: front wheel and headlight. */
function detail(type, color, id, caption) {
  const b = BODIES[type];
  const s = 2.8;
  const focus = [Math.max(...b.wheels) + 30, 225];
  const tx = 800 - focus[0] * s;
  const ty = 560 - focus[1] * s;
  return svg(`${sceneDefs(id, "#e8dcc2")}
  <rect width="1600" height="1000" fill="url(#bg-${id})"/>
  <ellipse cx="900" cy="300" rx="1100" ry="800" fill="url(#spot-${id})"/>
  <g transform="translate(${f(tx)} ${f(ty)}) scale(${s})">${car(type, color, id, { lightsOn: true })}</g>
  ${label(caption)}`);
}

function write(path, content) {
  mkdirSync(dirname(out(path)), { recursive: true });
  writeFileSync(out(path), content);
}

/* ------------------------------------------------------- demo vehicle list
 * Keep slugs in sync with src/data/vehicles.ts.
 */
const VEHICLES = [
  ["toyota-calya-1-2-g-2021", "mpv", "#9ea3a8"],
  ["suzuki-ertiga-gx-2020", "mpv", "#5d6b78"],
  ["honda-brio-rs-2022", "hatch", "#a3242b"],
  ["toyota-yaris-s-gr-sport-2021", "hatch", "#e4e2dc"],
  ["toyota-fortuner-vrz-2020", "suv", "#1c1d1f"],
  ["toyota-innova-zenix-hybrid-2023", "mpv", "#6f7275"],
  ["toyota-camry-2-5-v-2022", "sedan", "#202326"],
  ["honda-civic-rs-2022", "sedan", "#2d4a6b"],
  ["mazda-mx-5-rf-2019", "roadster", "#8f1d24"],
  ["toyota-gr86-2023", "coupe", "#e8e6e1"],
  ["mercedes-benz-230e-w123-1983", "classic", "#d9cfb8"],
  ["toyota-sprinter-trueno-ae86-1985", "ae86", "#ecebe6"],
  ["honda-s2000-ap1-2001", "roadster", "#c9c7c2"],
  ["mercedes-benz-s450-l-2021", "luxury", "#0f1012"],
  ["bmw-530i-m-sport-2021", "luxury", "#3a4552"],
];

for (const [slug, type, color] of VEHICLES) {
  const caption = "KaEL MOTORS · ILLUSTRATION";
  write(`vehicles/${slug}-1.svg`, profile(type, color, `${slug}-a`, caption));
  write(`vehicles/${slug}-2.svg`, night(type, color, `${slug}-b`, caption));
  write(`vehicles/${slug}-3.svg`, detail(type, color, `${slug}-c`, caption));
}

/* ----------------------------------------------------------- categories */
const CATEGORIES = [
  ["daily", "mpv", "#8d9196"],
  ["city", "hatch", "#9b2a2f"],
  ["suv-mpv", "suv", "#2a2c2f"],
  ["sedan", "sedan", "#33383e"],
  ["sports", "coupe", "#e6e4df"],
  ["classic", "classic", "#d6ccb4"],
  ["luxury", "luxury", "#111214"],
  ["collectible", "ae86", "#ecebe6"],
];
for (const [cat, type, color] of CATEGORIES) {
  write(`categories/${cat}.svg`, profile(type, color, `cat-${cat}`, ""));
}

/** Car only, transparent background (used as the hero/intro fallback). */
function cutout(type, color, id) {
  const s = 1.5;
  const tx = (1600 - LEN * s) / 2;
  const ty = 700 - 300 * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 800">${sceneDefs(id, "#e8dcc2")}
  <ellipse cx="800" cy="708" rx="600" ry="34" fill="url(#shadow-${id})"/>
  <g transform="translate(${f(tx)} ${f(ty)}) scale(${s})">${car(type, color, id)}</g></svg>\n`;
}

/* --------------------------------------------------------------- brand art */
write("ae86-silhouette.svg", cutout("ae86", "#ecebe6", "ae86"));
write("about-showroom.svg", night("luxury", "#16181a", "about-a", ""));
write("about-detail.svg", detail("ae86", "#ecebe6", "about-b", ""));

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

console.log(`Generated ${VEHICLES.length * 3 + CATEGORIES.length + 4} placeholder illustrations.`);
