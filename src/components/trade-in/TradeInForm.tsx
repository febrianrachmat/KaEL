"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { getVehicleBySlug, vehicles } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import { formatMileage, formatNumber } from "@/lib/formatCurrency";
import { tradeInUrl, vehicleDisplayName } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/locale-store";
import type { Transmission } from "@/types/vehicle";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FieldLabel, Select } from "@/components/ui/Select";
import { cn } from "@/components/ui/cn";

const MIN_YEAR = 1950;

const inputClass =
  "h-12 w-full border border-line-strong bg-obsidian px-4 text-sm text-ivory placeholder:text-ivory/25 transition-colors hover:border-ivory/40 focus:border-gold focus:outline-none aria-[invalid=true]:border-red-400/70";

const targets = vehicles
  .filter((v) => v.status === "available")
  .map((v) => ({ slug: v.slug, name: vehicleDisplayName(v) }))
  .sort((a, b) => a.name.localeCompare(b.name));

type Errors = { car?: string; year?: string };

/**
 * Trade-in request. Nothing is sent to a server: on submit the details are
 * turned into a WhatsApp message that the visitor reviews and sends.
 * `?car=<slug>` preselects the car they are interested in.
 */
export function TradeInForm() {
  const t = useDictionary();
  const locale = useLocale();
  const id = useId();
  const params = useSearchParams();
  const [target, setTarget] = useState(() => {
    const slug = params.get("car") ?? "";
    return targets.some((x) => x.slug === slug) ? slug : "";
  });
  const [car, setCar] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState<number | null>(null);
  const [transmission, setTransmission] = useState<Transmission | "">("");
  const [condition, setCondition] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const carRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const maxYear = new Date().getFullYear() + 1;
    const y = Number(year);
    const next: Errors = {};
    if (!car.trim()) next.car = t.tradeIn.errors.car;
    if (!Number.isInteger(y) || y < MIN_YEAR || y > maxYear) next.year = t.tradeIn.errors.year(maxYear);
    setErrors(next);
    if (next.car) return carRef.current?.focus();
    if (next.year) return yearRef.current?.focus();

    const targetVehicle = target ? getVehicleBySlug(target) : undefined;
    const url = tradeInUrl(t.whatsapp.tradeIn, {
      car,
      year: String(y),
      mileage: mileage === null ? "" : formatMileage(mileage),
      transmission: transmission ? t.vehicle.transmissionValue[transmission] : "",
      condition,
      target: targetVehicle ? vehicleDisplayName(targetVehicle) : null,
      name,
    });
    trackEvent("Trade-in Submitted", { target: target || "none", lang: locale });
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  };

  const optional = <span className="ml-1.5 normal-case tracking-normal text-ivory/30">({t.tradeIn.optional})</span>;

  return (
    <form noValidate onSubmit={onSubmit} className="border border-line bg-graphite/40 p-6 sm:p-10">
      <h2 className="font-display text-3xl text-ivory">{t.tradeIn.formTitle}</h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id={`${id}-car`} label={t.tradeIn.car} error={errors.car} className="sm:col-span-2">
          <input
            ref={carRef}
            id={`${id}-car`}
            type="text"
            autoComplete="off"
            maxLength={80}
            required
            placeholder={t.tradeIn.carPlaceholder}
            value={car}
            onChange={(e) => {
              setCar(e.target.value);
              if (errors.car) setErrors((x) => ({ ...x, car: undefined }));
            }}
            aria-invalid={Boolean(errors.car)}
            aria-describedby={errors.car ? `${id}-car-error` : undefined}
            className={inputClass}
          />
        </Field>

        <Field id={`${id}-year`} label={t.tradeIn.year} error={errors.year}>
          <input
            ref={yearRef}
            id={`${id}-year`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            required
            placeholder={t.tradeIn.yearPlaceholder}
            value={year}
            onChange={(e) => {
              setYear(e.target.value.replace(/\D/g, "").slice(0, 4));
              if (errors.year) setErrors((x) => ({ ...x, year: undefined }));
            }}
            aria-invalid={Boolean(errors.year)}
            aria-describedby={errors.year ? `${id}-year-error` : undefined}
            className={inputClass}
          />
        </Field>

        <Field id={`${id}-km`} label={<>{t.tradeIn.mileage}{optional}</>}>
          <input
            id={`${id}-km`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={mileage === null ? "" : formatNumber(mileage)}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 7);
              setMileage(digits ? Number(digits) : null);
            }}
            className={inputClass}
          />
        </Field>

        <Field id={`${id}-trans`} label={<>{t.tradeIn.transmission}{optional}</>}>
          <Select
            id={`${id}-trans`}
            value={transmission}
            onChange={(e) => setTransmission(e.target.value as Transmission | "")}
          >
            <option value="">–</option>
            <option value="automatic">{t.vehicle.transmissionValue.automatic}</option>
            <option value="manual">{t.vehicle.transmissionValue.manual}</option>
          </Select>
        </Field>

        <Field id={`${id}-name`} label={<>{t.tradeIn.name}{optional}</>}>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id={`${id}-cond`} label={<>{t.tradeIn.condition}{optional}</>} className="sm:col-span-2">
          <textarea
            id={`${id}-cond`}
            rows={3}
            maxLength={400}
            placeholder={t.tradeIn.conditionPlaceholder}
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className={cn(inputClass, "h-auto resize-y py-3 leading-relaxed")}
          />
        </Field>

        <Field id={`${id}-target`} label={t.tradeIn.target} className="sm:col-span-2">
          <Select id={`${id}-target`} value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="">{t.tradeIn.targetNone}</option>
            {targets.map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Button type="submit" variant="gold" size="lg" className="mt-10 w-full sm:w-auto">
        <WhatsAppIcon className="size-5" />
        {t.tradeIn.submit}
      </Button>
      <p className="mt-5 text-xs leading-relaxed text-ivory/40">
        {t.tradeIn.privacy} {t.tradeIn.disclaimer}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
