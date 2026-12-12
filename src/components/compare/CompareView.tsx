"use client";

import Link from "@/components/ui/LocaleLink";
import { useEffect, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { getVehicleBySlug } from "@/data/vehicles";
import { useDictionary, useLocale } from "@/i18n/locale-store";
import { COMPARE_MAX, clearCompare, removeFromCompare, useCompare } from "@/lib/compareStore";
import { useIsClient } from "@/lib/hooks";
import { formatMileage, formatRupiah } from "@/lib/formatCurrency";
import { compareInquiryUrl, vehicleDisplayName, vehicleInquiryUrl } from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/components/ui/cn";
import { StatusBadge } from "@/components/vehicles/StatusBadge";
import { VehicleImage } from "@/components/vehicles/VehicleImage";

/** Index of the single best value, or -1 when there is no clear winner. */
function bestIndex(values: (number | null)[], better: (a: number, b: number) => boolean) {
  let best = -1;
  let tie = false;
  values.forEach((v, i) => {
    if (v === null) return;
    const current = best === -1 ? null : values[best];
    if (current === null || current === undefined || better(v, current)) {
      best = i;
      tie = false;
    } else if (v === current) {
      tie = true;
    }
  });
  const counted = values.filter((v) => v !== null).length;
  return counted >= 2 && !tie ? best : -1;
}

export function CompareView() {
  const t = useDictionary();
  const isClient = useIsClient();
  const list = useCompare()
    .map(getVehicleBySlug)
    .filter((v): v is Vehicle => Boolean(v));

  return (
    <>
      <PageHeader eyebrow={t.compare.eyebrow} title={t.headlines.compare} support={t.compare.support} />
      <Container data-placement="compare" className="py-14 sm:py-20">
        {!isClient ? (
          <div aria-hidden className="h-96 animate-pulse bg-graphite/60" />
        ) : list.length === 0 ? (
          <EmptyState />
        ) : (
          <CompareTable list={list} />
        )}
      </Container>
    </>
  );
}

function EmptyState() {
  const t = useDictionary();
  return (
    <div className="flex flex-col items-center border border-line px-6 py-20 text-center sm:py-28">
      <p className="max-w-xl font-display text-4xl italic text-ivory/85 sm:text-5xl">{t.compare.emptyTitle}</p>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/55 sm:text-base">{t.compare.emptyBody}</p>
      <ButtonLink href="/collection" variant="gold" className="mt-10">
        {t.compare.browse}
      </ButtonLink>
    </div>
  );
}

type Row = {
  label: string;
  cells: ReactNode[];
  /** Column that gets the highlight label, -1 for none. */
  best?: number;
  bestLabel?: string;
};

function CompareTable({ list }: { list: Vehicle[] }) {
  const t = useDictionary();
  const locale = useLocale();

  // Count each visit to a full comparison once (not every removal).
  const ready = list.length >= 2;
  useEffect(() => {
    if (ready) trackEvent("Compare Opened", { cars: list.length, lang: locale });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per visit
  }, [ready]);
  const empty = COMPARE_MAX - list.length;

  const priceBest = bestIndex(
    list.map((v) => (v.status === "available" ? v.price : null)),
    (a, b) => a < b,
  );
  const mileageBest = bestIndex(list.map((v) => v.mileage), (a, b) => a < b);
  const yearBest = bestIndex(list.map((v) => v.year), (a, b) => a > b);

  const rows: Row[] = [
    {
      label: t.vehicle.price,
      cells: list.map((v) => (
        <span
          key={v.slug}
          className={cn(
            "font-display text-2xl",
            v.price === null ? "italic text-ivory/75" : "text-gold-soft",
            v.status === "sold" && "text-ivory/55 line-through decoration-1",
          )}
        >
          {formatRupiah(v.price, t.vehicle.priceOnRequest)}
        </span>
      )),
      best: priceBest,
      bestLabel: t.compare.lowestPrice,
    },
    {
      label: t.compare.status,
      cells: list.map((v) => <StatusBadge key={v.slug} status={v.status} label={t.vehicle.status[v.status]} />),
    },
    {
      label: t.vehicle.year,
      cells: list.map((v) => v.year),
      best: yearBest,
      bestLabel: t.compare.newest,
    },
    {
      label: t.vehicle.mileage,
      cells: list.map((v) => formatMileage(v.mileage)),
      best: mileageBest,
      bestLabel: t.compare.lowestMileage,
    },
    { label: t.vehicle.transmission, cells: list.map((v) => t.vehicle.transmissionValue[v.transmission]) },
    { label: t.vehicle.fuel, cells: list.map((v) => t.vehicle.fuelValue[v.fuel]) },
    { label: t.vehicle.color, cells: list.map((v) => v.exteriorColor[locale]) },
    { label: t.vehicle.category, cells: list.map((v) => t.categoryNames[v.category]) },
    {
      label: t.detail.features,
      cells: list.map((v) => (
        <ul key={v.slug} className="flex flex-col gap-2">
          {v.features.map((f) => (
            <li key={f.en} className="flex gap-2.5">
              <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={1.8} />
              {f[locale]}
            </li>
          ))}
        </ul>
      )),
    },
    {
      label: t.detail.condition,
      cells: list.map((v) => <span key={v.slug} className="text-ivory/60">{v.condition[locale]}</span>),
    },
  ];

  const labelCell =
    "sticky left-0 z-10 w-24 bg-obsidian py-5 pr-4 text-left align-top text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/55 sm:w-44";
  const filler = Array.from({ length: empty }, (_, i) => <td key={`f-${i}`} className="border-l border-line" />);

  return (
    <>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[40rem] table-fixed border-collapse text-sm">
          <caption className="sr-only">{t.headlines.compare}</caption>
          <thead>
            <tr>
              <td className={cn(labelCell, "align-bottom")} />
              {list.map((v) => (
                <th key={v.slug} scope="col" className="border-l border-line px-4 pb-6 text-left align-top font-normal sm:px-6">
                  <div className="relative aspect-[16/10] bg-graphite">
                    <VehicleImage src={v.images[0]} alt="" fill sizes="(min-width: 1024px) 26vw, 45vw" className={cn("object-cover", v.status === "sold" && "grayscale-[60%]")} />
                    {v.demo && (
                      <span className="absolute left-2 top-2 bg-obsidian/70 px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-ivory/60">
                        {t.vehicle.demo}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeFromCompare(v.slug)}
                      aria-label={t.compare.remove(vehicleDisplayName(v))}
                      className="absolute right-2 top-2 inline-flex size-8 items-center justify-center bg-obsidian/75 text-ivory/80 backdrop-blur transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      <X aria-hidden className="size-4" strokeWidth={1.6} />
                    </button>
                  </div>
                  <p className="eyebrow mt-5 !tracking-[0.24em]">{v.brand}</p>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory sm:text-3xl">
                    <Link href={`/cars/${v.slug}`} className="transition-colors hover:text-gold-soft">
                      {v.model}
                    </Link>
                  </p>
                  <p className="mt-1 text-xs text-ivory/55">{[v.variant, v.year].filter(Boolean).join(" · ")}</p>
                </th>
              ))}
              {Array.from({ length: empty }, (_, i) => (
                <td key={`add-${i}`} className="border-l border-line px-4 pb-6 align-top sm:px-6">
                  <Link
                    href="/collection"
                    className="flex aspect-[16/10] flex-col items-center justify-center gap-3 border border-dashed border-ivory/20 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ivory/55 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Plus aria-hidden className="size-5" strokeWidth={1.4} />
                    {t.compare.addAnother}
                  </Link>
                  {list.length < 2 && <p className="mt-4 text-xs text-ivory/55">{t.compare.needMore}</p>}
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className={labelCell}>
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={list[i].slug} className="border-l border-line px-4 py-5 align-top text-ivory/85 sm:px-6">
                    {cell}
                    {row.best === i && (
                      <span className="mt-2 flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">
                        <span aria-hidden className="size-1 rounded-full bg-gold" />
                        {row.bestLabel}
                      </span>
                    )}
                  </td>
                ))}
                {filler}
              </tr>
            ))}
            <tr className="border-t border-line">
              <td className={labelCell} />
              {list.map((v) => (
                <td key={v.slug} className="border-l border-line px-4 py-6 align-top sm:px-6">
                  <div className="flex flex-col gap-3">
                    <a
                      href={vehicleInquiryUrl(t.whatsapp, v)}
                      data-car={v.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
                    >
                      <WhatsAppIcon className="size-4" />
                      {v.status === "sold" ? t.detail.askSimilar : t.vehicle.inquire}
                    </a>
                    <Link
                      href={`/cars/${v.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-gold"
                    >
                      {t.vehicle.viewDetails}
                      <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </td>
              ))}
              {filler}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-ivory/55">{t.compare.note}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={clearCompare}
            className="h-12 px-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/55 transition-colors hover:text-gold"
          >
            {t.compare.clear}
          </button>
          {list.length >= 2 && (
            <ButtonLink href={compareInquiryUrl(t.whatsapp.compare, list)} variant="gold">
              <WhatsAppIcon className="size-4" />
              {t.compare.askAll}
            </ButtonLink>
          )}
        </div>
      </div>
    </>
  );
}
