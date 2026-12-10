import type { Transmission, Vehicle, VehicleCategory, VehicleStatus } from "@/types/vehicle";

export type SortKey = "newest" | "year-desc" | "price-asc" | "price-desc";
export const sortKeys: SortKey[] = ["newest", "year-desc", "price-asc", "price-desc"];

export interface VehicleFilters {
  query: string;
  category: VehicleCategory | "all";
  priceMin: number | null;
  priceMax: number | null;
  yearMin: number | null;
  yearMax: number | null;
  transmission: Transmission | "all";
  availability: VehicleStatus | "all";
  sort: SortKey;
}

export const defaultFilters: VehicleFilters = {
  query: "",
  category: "all",
  priceMin: null,
  priceMax: null,
  yearMin: null,
  yearMax: null,
  transmission: "all",
  availability: "all",
  sort: "newest",
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
}

export function filterVehicles(list: Vehicle[], f: VehicleFilters): Vehicle[] {
  const terms = normalize(f.query).split(" ").filter(Boolean);
  const hasPriceRange = f.priceMin !== null || f.priceMax !== null;

  const result = list.filter((v) => {
    if (terms.length) {
      const haystack = normalize(`${v.brand} ${v.model} ${v.variant ?? ""} ${v.year}`);
      if (!terms.every((t) => haystack.includes(t))) return false;
    }
    if (f.category !== "all" && v.category !== f.category) return false;
    if (f.transmission !== "all" && v.transmission !== f.transmission) return false;
    if (f.availability !== "all" && v.status !== f.availability) return false;
    if (f.yearMin !== null && v.year < f.yearMin) return false;
    if (f.yearMax !== null && v.year > f.yearMax) return false;
    if (hasPriceRange) {
      // "Price on request" cars cannot be compared against a range.
      if (v.price === null) return false;
      if (f.priceMin !== null && v.price < f.priceMin) return false;
      if (f.priceMax !== null && v.price > f.priceMax) return false;
    }
    return true;
  });

  // Available cars first, then the chosen order.
  const statusRank = (v: Vehicle) => (v.status === "available" ? 0 : 1);
  const byPrice = (dir: 1 | -1) => (a: Vehicle, b: Vehicle) => {
    // Price on request goes last for both directions.
    if (a.price === null && b.price === null) return 0;
    if (a.price === null) return 1;
    if (b.price === null) return -1;
    return (a.price - b.price) * dir;
  };
  const comparators: Record<SortKey, (a: Vehicle, b: Vehicle) => number> = {
    newest: (a, b) => b.listedAt.localeCompare(a.listedAt),
    "year-desc": (a, b) => b.year - a.year,
    "price-asc": byPrice(1),
    "price-desc": byPrice(-1),
  };
  return result.sort(
    (a, b) => statusRank(a) - statusRank(b) || comparators[f.sort](a, b),
  );
}

export function countActiveFilters(f: VehicleFilters): number {
  let n = 0;
  if (f.query.trim()) n++;
  if (f.category !== "all") n++;
  if (f.priceMin !== null || f.priceMax !== null) n++;
  if (f.yearMin !== null || f.yearMax !== null) n++;
  if (f.transmission !== "all") n++;
  if (f.availability !== "all") n++;
  return n;
}

/* ------------------------------------------------------------------ URL sync */

const toInt = (v: string | null) => {
  if (!v) return null;
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** Reads filters from the query string. Unknown values fall back to defaults. */
export function parseFilters(
  params: { get(name: string): string | null },
  isCategory: (v: string | null) => v is VehicleCategory,
): VehicleFilters {
  const category = params.get("category");
  const transmission = params.get("transmission");
  const availability = params.get("availability");
  const sort = params.get("sort");
  return {
    query: params.get("q") ?? "",
    category: isCategory(category) ? category : "all",
    priceMin: toInt(params.get("priceMin")),
    priceMax: toInt(params.get("priceMax")),
    yearMin: toInt(params.get("yearMin")),
    yearMax: toInt(params.get("yearMax")),
    transmission: transmission === "manual" || transmission === "automatic" ? transmission : "all",
    availability: availability === "available" || availability === "sold" ? availability : "all",
    sort: sortKeys.includes(sort as SortKey) ? (sort as SortKey) : "newest",
  };
}

/** Serialises filters to a query string, leaving out defaults. */
export function filtersToQuery(f: VehicleFilters): string {
  const p = new URLSearchParams();
  if (f.query.trim()) p.set("q", f.query);
  if (f.category !== "all") p.set("category", f.category);
  if (f.priceMin !== null) p.set("priceMin", String(f.priceMin));
  if (f.priceMax !== null) p.set("priceMax", String(f.priceMax));
  if (f.yearMin !== null) p.set("yearMin", String(f.yearMin));
  if (f.yearMax !== null) p.set("yearMax", String(f.yearMax));
  if (f.transmission !== "all") p.set("transmission", f.transmission);
  if (f.availability !== "all") p.set("availability", f.availability);
  if (f.sort !== "newest") p.set("sort", f.sort);
  return p.toString();
}
