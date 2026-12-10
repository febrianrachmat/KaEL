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
