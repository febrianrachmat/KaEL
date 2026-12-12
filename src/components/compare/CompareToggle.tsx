"use client";

import { Check, Plus } from "lucide-react";
import { useDictionary, useLocale } from "@/i18n/locale-store";
import { toggleCompare, useCompare } from "@/lib/compareStore";
import { trackEvent } from "@/lib/analytics";
import { vehicleDisplayName } from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

type Props = {
  vehicle: Vehicle;
  /** "chip" sits on a card photo, "button" is a full outline button. */
  variant?: "chip" | "button";
  className?: string;
};

/** Adds a car to, or removes it from, the compare list. */
export function CompareToggle({ vehicle, variant = "chip", className }: Props) {
  const t = useDictionary();
  const locale = useLocale();
  const selected = useCompare().includes(vehicle.slug);
  const toggle = () => {
    const changed = toggleCompare(vehicle.slug);
    if (changed && !selected) trackEvent("Compare Added", { car: vehicle.slug, lang: locale });
  };
  const Icon = selected ? Check : Plus;

  if (variant === "button") {
    return (
      <button
        type="button"
        aria-pressed={selected}
        onClick={toggle}
        className={buttonClasses("outline", "lg", cn(selected && "border-gold text-gold", className))}
      >
        <Icon aria-hidden className="size-4" strokeWidth={1.6} />
        {selected ? t.compare.removeLong : t.compare.addLong}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={t.compare.toggle(vehicleDisplayName(vehicle))}
      onClick={toggle}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 px-2.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] backdrop-blur transition-colors duration-300",
        selected
          ? "bg-gold text-obsidian hover:bg-gold-soft"
          : "bg-obsidian/70 text-ivory/75 hover:bg-obsidian/90 hover:text-gold",
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
      {selected ? t.compare.added : t.compare.add}
    </button>
  );
}
