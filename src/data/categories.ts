import type { VehicleCategory } from "@/types/vehicle";

/**
 * Display order of categories across the site. Labels live in the dictionary.
 * Each tile reuses a photo from the inventory (see src/data/photoCredits.ts).
 */
export const categories: { id: VehicleCategory; image: string }[] = [
  { id: "daily", image: "/images/vehicles/toyota-calya-1-2-g-2021-1.webp" },
  { id: "city", image: "/images/vehicles/honda-brio-rs-2022-1.webp" },
  { id: "suv-mpv", image: "/images/vehicles/toyota-fortuner-vrz-2020-1.webp" },
  { id: "sedan", image: "/images/vehicles/toyota-camry-2-5-v-2022-1.webp" },
  { id: "sports", image: "/images/vehicles/mazda-mx-5-rf-2019-1.webp" },
  { id: "classic", image: "/images/vehicles/mercedes-benz-230e-w123-1983-1.webp" },
  { id: "luxury", image: "/images/vehicles/mercedes-benz-s450-l-2021-1.webp" },
  { id: "collectible", image: "/images/vehicles/toyota-sprinter-trueno-ae86-1985-1.webp" },
];

export const categoryIds = categories.map((c) => c.id);

export function isCategory(value: string | null | undefined): value is VehicleCategory {
  return !!value && (categoryIds as string[]).includes(value);
}
