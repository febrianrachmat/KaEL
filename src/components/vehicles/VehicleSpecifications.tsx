"use client";

import { Calendar, Cog, Fuel, Gauge, Palette, Tag } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import type { Vehicle } from "@/types/vehicle";
import { useVehicleText } from "./useVehicleText";

export function VehicleSpecifications({ vehicle }: { vehicle: Vehicle }) {
  const t = useDictionary();
  const text = useVehicleText(vehicle);
  const rows = [
    { icon: Calendar, label: t.vehicle.year, value: String(vehicle.year) },
    { icon: Gauge, label: t.vehicle.mileage, value: text.mileage },
    { icon: Cog, label: t.vehicle.transmission, value: text.transmission },
    { icon: Fuel, label: t.vehicle.fuel, value: text.fuel },
    { icon: Palette, label: t.vehicle.color, value: text.color },
    { icon: Tag, label: t.vehicle.category, value: text.category },
  ];
  return (
    <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-obsidian p-5">
          <dt className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/55">
            <Icon aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} />
            {label}
          </dt>
          <dd className="mt-2 text-sm text-ivory sm:text-base">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
