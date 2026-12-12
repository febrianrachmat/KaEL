"use client";

import Link from "@/components/ui/LocaleLink";
import { ArrowUpRight, Eye } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import type { Vehicle } from "@/types/vehicle";
import { cn } from "@/components/ui/cn";
import { CompareToggle } from "@/components/compare/CompareToggle";
import { VehicleImage } from "./VehicleImage";
import { StatusBadge } from "./StatusBadge";
import { useVehicleText } from "./useVehicleText";

type Props = {
  vehicle: Vehicle;
  onQuickView?: (vehicle: Vehicle) => void;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
};

export function VehicleCard({ vehicle, onQuickView, priority, headingLevel: H = "h3" }: Props) {
  const t = useDictionary();
  const text = useVehicleText(vehicle);
  const href = `/cars/${vehicle.slug}`;
  const sold = vehicle.status === "sold";

  return (
    <article className="group/card relative flex flex-col">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[16/10] overflow-hidden bg-graphite"
      >
        <VehicleImage
          src={vehicle.images[0]}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-transform duration-[1.4s] ease-luxe group-hover/card:scale-[1.06]",
            sold && "grayscale-[60%]",
          )}
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover/card:opacity-100"
        />
        {vehicle.demo && (
          <span className="absolute left-4 top-4 bg-obsidian/70 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60 backdrop-blur">
            {t.vehicle.demo}
          </span>
        )}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover/card:scale-x-100"
        />
      </Link>
      <CompareToggle vehicle={vehicle} className="absolute right-4 top-4 z-10" />

      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow !tracking-[0.26em]">{vehicle.brand}</p>
            <H className="mt-2 font-display text-[1.75rem] leading-tight text-ivory">
              <Link href={href} className="transition-colors duration-300 hover:text-gold-soft">
                {vehicle.model}
                {vehicle.variant && (
                  <span className="ml-2 text-lg text-ivory/55">{vehicle.variant}</span>
                )}
              </Link>
            </H>
          </div>
          <StatusBadge status={vehicle.status} label={text.status} className="mt-1 shrink-0" />
        </div>

        <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8rem] text-ivory/55">
          <div className="flex gap-1.5">
            <dt className="sr-only">{t.vehicle.year}</dt>
            <dd>{vehicle.year}</dd>
          </div>
          <span aria-hidden className="size-0.5 rounded-full bg-ivory/30" />
          <div className="flex gap-1.5">
            <dt className="sr-only">{t.vehicle.transmission}</dt>
            <dd>{text.transmission}</dd>
          </div>
          <span aria-hidden className="size-0.5 rounded-full bg-ivory/30" />
          <div className="flex gap-1.5">
            <dt className="sr-only">{t.vehicle.mileage}</dt>
            <dd>{text.mileage}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-5">
          <p className="min-w-0">
            <span className="sr-only">{t.vehicle.price}: </span>
            <span
              className={cn(
                "font-display text-2xl leading-none",
                vehicle.price === null ? "italic text-ivory/70" : "text-ivory",
                sold && "text-ivory/55 line-through decoration-1",
              )}
            >
              {text.price}
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-5">
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(vehicle)}
                className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-gold"
                aria-label={`${t.vehicle.quickView}: ${text.name}`}
              >
                <Eye className="size-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">{t.vehicle.quickView}</span>
              </button>
            )}
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
              aria-label={`${t.vehicle.viewDetails}: ${text.name}`}
            >
              {t.vehicle.viewDetails}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
