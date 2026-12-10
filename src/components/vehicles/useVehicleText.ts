"use client";

import { useDictionary, useLocale } from "@/i18n/locale-store";
import { formatMileage, formatRupiah } from "@/lib/formatCurrency";
import { vehicleDisplayName, vehicleInquiryUrl } from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";

/** Localised, formatted strings for a vehicle. */
export function useVehicleText(vehicle: Vehicle) {
  const t = useDictionary();
  const locale = useLocale();
  return {
    name: vehicleDisplayName(vehicle),
    title: [vehicle.brand, vehicle.model].join(" "),
    price: formatRupiah(vehicle.price, t.vehicle.priceOnRequest),
    mileage: formatMileage(vehicle.mileage),
    transmission: t.vehicle.transmissionValue[vehicle.transmission],
    fuel: t.vehicle.fuelValue[vehicle.fuel],
    status: t.vehicle.status[vehicle.status],
    category: t.categoryNames[vehicle.category],
    color: vehicle.exteriorColor[locale],
    description: vehicle.description[locale],
    condition: vehicle.condition[locale],
    features: vehicle.features.map((f) => f[locale]),
    whatsappUrl: vehicleInquiryUrl(t.whatsapp, vehicle),
  };
}
