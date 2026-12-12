"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/data/categories";
import { useDictionary } from "@/i18n/locale-store";
import { countActiveFilters, sortKeys, type SortKey, type VehicleFilters as Filters } from "@/lib/filters";
import { formatNumber } from "@/lib/formatCurrency";
import type { Transmission, VehicleCategory, VehicleStatus } from "@/types/vehicle";
import { FieldLabel, Select } from "@/components/ui/Select";
import { cn } from "@/components/ui/cn";

type Props = {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
  resultCount: number;
  years: number[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

function PriceInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="0"
        value={value === null ? "" : formatNumber(value)}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "").slice(0, 13);
          onChange(digits ? Number(digits) : null);
        }}
        className="h-12 w-full border border-line-strong bg-obsidian px-4 text-sm text-ivory placeholder:text-ivory/25 transition-colors hover:border-ivory/40 focus:border-gold focus:outline-none"
      />
    </div>
  );
}

export function VehicleFilters({ filters, onChange, onReset, resultCount, years }: Props) {
  const t = useDictionary();
  const id = useId();
  const [panelOpen, setPanelOpen] = useState(false);
  const advancedCount =
    (filters.priceMin !== null || filters.priceMax !== null ? 1 : 0) +
    (filters.yearMin !== null || filters.yearMax !== null ? 1 : 0) +
    (filters.transmission !== "all" ? 1 : 0) +
    (filters.availability !== "all" ? 1 : 0);
  const active = countActiveFilters(filters);
  const hasPriceRange = filters.priceMin !== null || filters.priceMax !== null;

  return (
    <div className="flex flex-col gap-6">
      {/* Search + toggles */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor={`${id}-q`} className="sr-only">
            {t.collection.search}
          </label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ivory/55" strokeWidth={1.5} />
          <input
            id={`${id}-q`}
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder={t.collection.search}
            autoComplete="off"
            className="h-12 w-full border border-line-strong bg-obsidian pl-11 pr-10 text-sm text-ivory placeholder:text-ivory/35 transition-colors hover:border-ivory/40 focus:border-gold focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ query: "" })}
              aria-label={t.vehicle.close}
              className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center text-ivory/55 hover:text-gold"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPanelOpen((o) => !o)}
            aria-expanded={panelOpen}
            aria-controls={`${id}-panel`}
            className={cn(
              "inline-flex h-12 flex-1 items-center justify-center gap-3 border px-5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] transition-colors sm:flex-none",
              panelOpen || advancedCount > 0
                ? "border-gold text-gold"
                : "border-line-strong text-ivory/80 hover:border-ivory/40",
            )}
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.5} />
            {panelOpen ? t.collection.hideFilters : t.collection.showFilters}
            {advancedCount > 0 && (
              <span className="inline-flex size-5 items-center justify-center bg-gold text-[0.6rem] text-obsidian">
                {advancedCount}
              </span>
            )}
          </button>
          <div className="flex-1 sm:w-56 sm:flex-none">
            <label htmlFor={`${id}-sort`} className="sr-only">
              {t.collection.sort}
            </label>
            <Select
              id={`${id}-sort`}
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortKey })}
            >
              {sortKeys.map((k) => (
                <option key={k} value={k}>
                  {t.collection.sortOptions[k]}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div
        role="group"
        aria-label={t.collection.category}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {(["all", ...categories.map((c) => c.id)] as const).map((c) => {
          const selected = filters.category === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange({ category: c as VehicleCategory | "all" })}
              className={cn(
                "h-10 shrink-0 border px-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                selected
                  ? "border-gold bg-gold text-obsidian"
                  : "border-line-strong text-ivory/65 hover:border-ivory/40 hover:text-ivory",
              )}
            >
              {c === "all" ? t.collection.allCategories : t.categoryNames[c]}
            </button>
          );
        })}
      </div>

      {/* Advanced filters */}
      <AnimatePresence initial={false}>
        {panelOpen && (
          <motion.div
            id={`${id}-panel`}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 border border-line bg-graphite/50 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
              <PriceInput
                id={`${id}-pmin`}
                label={t.collection.priceMin}
                value={filters.priceMin}
                onChange={(v) => onChange({ priceMin: v })}
              />
              <PriceInput
                id={`${id}-pmax`}
                label={t.collection.priceMax}
                value={filters.priceMax}
                onChange={(v) => onChange({ priceMax: v })}
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor={`${id}-ymin`}>{t.collection.yearMin}</FieldLabel>
                  <Select
                    id={`${id}-ymin`}
                    value={filters.yearMin ?? ""}
                    onChange={(e) => onChange({ yearMin: e.target.value ? Number(e.target.value) : null })}
                  >
                    <option value="">{t.collection.any}</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <FieldLabel htmlFor={`${id}-ymax`}>{t.collection.yearMax}</FieldLabel>
                  <Select
                    id={`${id}-ymax`}
                    value={filters.yearMax ?? ""}
                    onChange={(e) => onChange({ yearMax: e.target.value ? Number(e.target.value) : null })}
                  >
                    <option value="">{t.collection.any}</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor={`${id}-trans`}>{t.collection.transmission}</FieldLabel>
                  <Select
                    id={`${id}-trans`}
                    value={filters.transmission}
                    onChange={(e) => onChange({ transmission: e.target.value as Transmission | "all" })}
                  >
                    <option value="all">{t.collection.any}</option>
                    <option value="automatic">{t.vehicle.transmissionValue.automatic}</option>
                    <option value="manual">{t.vehicle.transmissionValue.manual}</option>
                  </Select>
                </div>
                <div>
                  <FieldLabel htmlFor={`${id}-avail`}>{t.collection.availability}</FieldLabel>
                  <Select
                    id={`${id}-avail`}
                    value={filters.availability}
                    onChange={(e) => onChange({ availability: e.target.value as VehicleStatus | "all" })}
                  >
                    <option value="all">{t.collection.availabilityOptions.all}</option>
                    <option value="available">{t.collection.availabilityOptions.available}</option>
                    <option value="sold">{t.collection.availabilityOptions.sold}</option>
                  </Select>
                </div>
              </div>
              {hasPriceRange && (
                <p className="text-xs italic text-ivory/55 sm:col-span-2 lg:col-span-4">{t.collection.priceNote}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result bar */}
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p aria-live="polite" className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ivory/55">
          {t.collection.results(resultCount)}
        </p>
        {active > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-gold"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.5} />
            {t.collection.reset}
          </button>
        )}
      </div>
    </div>
  );
}
