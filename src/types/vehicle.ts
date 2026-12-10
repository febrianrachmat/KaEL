import type { LocalizedText } from "@/config/site";

export type VehicleCategory =
  | "daily"
  | "city"
  | "suv-mpv"
  | "sedan"
  | "sports"
  | "classic"
  | "luxury"
  | "collectible";

export type Transmission = "automatic" | "manual";
export type Fuel = "petrol" | "diesel" | "hybrid" | "electric";
export type VehicleStatus = "available" | "sold";

/**
 * A single vehicle listing.
 *
 * Text that visitors read (description, condition, features) is stored in both
 * English and Indonesian because the website is bilingual.
 */
export interface Vehicle {
  id: string;
  /** URL segment for /cars/[slug]. Lowercase, dash separated, unique. */
  slug: string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  /** Price in Indonesian Rupiah. `null` shows "Price on request". */
  price: number | null;
  /** Odometer reading in kilometres. */
  mileage: number;
  transmission: Transmission;
  fuel: Fuel;
  category: VehicleCategory;
  exteriorColor: LocalizedText;
  condition: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  /** Paths under /public, first image is the cover. */
  images: string[];
  status: VehicleStatus;
  featured: boolean;
  /** Demo listings are labelled on the site so they are never mistaken for real stock. */
  demo?: boolean;
  /** ISO date the listing was added. Used for "Newest" sorting. */
  listedAt: string;
}
