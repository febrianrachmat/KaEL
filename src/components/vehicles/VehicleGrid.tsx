"use client";

import { useCallback, useState } from "react";
import type { Vehicle } from "@/types/vehicle";
import { cn } from "@/components/ui/cn";
import { VehicleCard } from "./VehicleCard";
import { VehicleQuickView } from "./VehicleQuickView";

type Props = {
  vehicles: Vehicle[];
  className?: string;
  priorityCount?: number;
};

/** Responsive grid: 3 columns on large screens, 2 on tablets, 1 on phones. */
export function VehicleGrid({ vehicles, className, priorityCount = 0 }: Props) {
  const [active, setActive] = useState<Vehicle | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <ul className={cn("grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {vehicles.map((v, i) => (
          <li key={v.id}>
            <VehicleCard vehicle={v} onQuickView={setActive} priority={i < priorityCount} />
          </li>
        ))}
      </ul>
      <VehicleQuickView vehicle={active} onClose={close} />
    </>
  );
}
