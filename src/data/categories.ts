import type { VehicleCategory } from "@/types/vehicle";

/** Display order of categories across the site. Labels live in the dictionary. */
export const categories: { id: VehicleCategory; image: string }[] = [
  { id: "daily", image: "/images/categories/daily.svg" },
  { id: "city", image: "/images/categories/city.svg" },
  { id: "suv-mpv", image: "/images/categories/suv-mpv.svg" },
  { id: "sedan", image: "/images/categories/sedan.svg" },
  { id: "sports", image: "/images/categories/sports.svg" },
  { id: "classic", image: "/images/categories/classic.svg" },
  { id: "luxury", image: "/images/categories/luxury.svg" },
  { id: "collectible", image: "/images/categories/collectible.svg" },
];

export const categoryIds = categories.map((c) => c.id);

export function isCategory(value: string | null | undefined): value is VehicleCategory {
  return !!value && (categoryIds as string[]).includes(value);
}
