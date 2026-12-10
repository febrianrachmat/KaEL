import { siteConfig } from "@/config/site";
import { dictionaries } from "@/i18n/dictionary";
import type { Vehicle } from "@/types/vehicle";
import { vehicleDisplayName } from "./whatsapp";

/**
 * schema.org structured data, so search engines understand the dealer and its cars.
 * Validate with https://search.google.com/test/rich-results after deploying.
 */

const base = () => siteConfig.url.replace(/\/$/, "");
const abs = (path: string) => `${base()}${path}`;
const dealerId = () => `${base()}/#dealer`;

export function dealerJsonLd() {
  const { contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "@id": dealerId(),
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: `${siteConfig.positioning} A multi-segment showroom for daily cars, classics, sports and luxury automobiles.`,
    url: base(),
    logo: abs("/icon.svg"),
    image: abs("/opengraph-image"),
    telephone: contact.phone,
    sameAs: [contact.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: contact.phone,
      url: `https://wa.me/${contact.whatsappNumber}`,
      availableLanguage: ["en", "id"],
    },
    ...(contact.address && {
      address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "ID" },
    }),
    ...(contact.mapsUrl && { hasMap: contact.mapsUrl }),
  };
}

export function vehicleBreadcrumbJsonLd(vehicle: Vehicle) {
  const t = dictionaries.en;
  const items = [
    { name: t.detail.breadcrumbHome, url: base() },
    { name: t.detail.breadcrumbCollection, url: abs("/collection") },
    { name: t.categoryNames[vehicle.category], url: abs(`/collection?category=${vehicle.category}`) },
    { name: vehicleDisplayName(vehicle), url: abs(`/cars/${vehicle.slug}`) },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

const fuelType: Record<Vehicle["fuel"], string> = {
  petrol: "Gasoline",
  diesel: "Diesel",
  hybrid: "Hybrid",
  electric: "Electric",
};

/**
 * Car listing with its offer. Returns null for demo listings: they are not
 * real stock, so they must not appear in search results as cars for sale.
 */
export function vehicleJsonLd(vehicle: Vehicle) {
  if (vehicle.demo) return null;
  const url = abs(`/cars/${vehicle.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["Car", "Product"],
    "@id": `${url}#vehicle`,
    name: vehicleDisplayName(vehicle),
    url,
    description: vehicle.description.en,
    image: vehicle.images.map(abs),
    brand: { "@type": "Brand", name: vehicle.brand },
    model: vehicle.variant ? `${vehicle.model} ${vehicle.variant}` : vehicle.model,
    vehicleModelDate: String(vehicle.year),
    productionDate: String(vehicle.year),
    mileageFromOdometer: { "@type": "QuantitativeValue", value: vehicle.mileage, unitCode: "KMT" },
    vehicleTransmission: vehicle.transmission === "automatic" ? "AutomaticTransmission" : "ManualTransmission",
    fuelType: fuelType[vehicle.fuel],
    color: vehicle.exteriorColor.en,
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "IDR",
      ...(vehicle.price !== null && { price: vehicle.price }),
      availability: vehicle.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      seller: { "@id": dealerId() },
    },
  };
}
