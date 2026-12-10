import { siteConfig } from "@/config/site";
import type { Vehicle } from "@/types/vehicle";

/**
 * Builds a wa.me link. The phone number comes from `siteConfig.contact.whatsappNumber`.
 * https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
 */
export function buildWhatsAppUrl(message?: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** "Toyota Camry 2.5 V 2022" — brand, model, optional variant and year. */
export function vehicleDisplayName(
  vehicle: Pick<Vehicle, "brand" | "model" | "variant" | "year">,
): string {
  return [vehicle.brand, vehicle.model, vehicle.variant, vehicle.year]
    .filter(Boolean)
    .join(" ");
}

type WhatsAppCopy = {
  general: string;
  vehicle: (name: string) => string;
  similar: (name: string) => string;
  search: string;
};

/** General showroom inquiry. */
export function generalInquiryUrl(copy: WhatsAppCopy): string {
  return buildWhatsAppUrl(copy.general);
}

/** Vehicle-specific inquiry, includes brand, model and year automatically. */
export function vehicleInquiryUrl(copy: WhatsAppCopy, vehicle: Vehicle): string {
  const name = vehicleDisplayName(vehicle);
  return buildWhatsAppUrl(
    vehicle.status === "sold" ? copy.similar(name) : copy.vehicle(name),
  );
}

/** Used by the empty state on the collection page. */
export function searchInquiryUrl(copy: WhatsAppCopy): string {
  return buildWhatsAppUrl(copy.search);
}

/** One message listing every car on the compare page. */
export function compareInquiryUrl(
  compare: (names: string[]) => string,
  list: Vehicle[],
): string {
  return buildWhatsAppUrl(compare(list.map(vehicleDisplayName)));
}

export type TradeInCopy = {
  intro: string;
  car: string;
  year: string;
  mileage: string;
  transmission: string;
  condition: string;
  target: string;
  targetNone: string;
  name: string;
  outro: string;
};

export type TradeInDetails = {
  car: string;
  year: string;
  /** Already formatted, e.g. "72.000 km". Empty when not given. */
  mileage: string;
  transmission: string;
  condition: string;
  /** Display name of the car they want, or null when undecided. */
  target: string | null;
  name: string;
};

/** Trade-in request as a WhatsApp message. Empty optional fields are left out. */
export function tradeInUrl(copy: TradeInCopy, d: TradeInDetails): string {
  const line = (label: string, value: string) =>
    value.trim() ? `• ${label}: ${value.trim()}` : null;
  const lines = [
    copy.intro,
    "",
    line(copy.car, d.car),
    line(copy.year, d.year),
    line(copy.mileage, d.mileage),
    line(copy.transmission, d.transmission),
    line(copy.condition, d.condition.replace(/\s+/g, " ")),
    line(copy.target, d.target ?? copy.targetNone),
    line(copy.name, d.name),
    "",
    copy.outro,
  ].filter((l): l is string => l !== null);
  return buildWhatsAppUrl(lines.join("\n"));
}
