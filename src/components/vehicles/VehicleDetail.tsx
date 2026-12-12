"use client";

import Link from "@/components/ui/LocaleLink";
import { ArrowRight, Check, ChevronRight, Repeat } from "lucide-react";
import { getRelatedVehicles } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import type { Vehicle } from "@/types/vehicle";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/components/ui/cn";
import { CompareToggle } from "@/components/compare/CompareToggle";
import { StatusBadge } from "./StatusBadge";
import { VehicleGallery } from "./VehicleGallery";
import { VehicleGrid } from "./VehicleGrid";
import { VehicleSpecifications } from "./VehicleSpecifications";
import { useVehicleText } from "./useVehicleText";

export function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const t = useDictionary();
  const text = useVehicleText(vehicle);
  const related = getRelatedVehicles(vehicle, 3);
  const sold = vehicle.status === "sold";

  return (
    <article className="pb-24 pt-[calc(var(--nav-height)+2rem)] sm:pt-[calc(var(--nav-height)+3rem)]">
      <Container>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/45">
            <li>
              <Link href="/" className="transition-colors hover:text-gold">
                {t.detail.breadcrumbHome}
              </Link>
            </li>
            <ChevronRight aria-hidden className="size-3" />
            <li>
              <Link href="/collection" className="transition-colors hover:text-gold">
                {t.detail.breadcrumbCollection}
              </Link>
            </li>
            <ChevronRight aria-hidden className="size-3" />
            <li>
              <Link href={`/collection?category=${vehicle.category}`} className="transition-colors hover:text-gold">
                {text.category}
              </Link>
            </li>
            <ChevronRight aria-hidden className="size-3" />
            <li aria-current="page" className="text-ivory/80">
              {vehicle.model}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <VehicleGallery images={vehicle.images} alt={text.name} demo={vehicle.demo} />
          </div>

          {/* Summary */}
          <aside data-placement="car-detail" className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">{vehicle.brand}</p>
                <StatusBadge status={vehicle.status} label={text.status} />
              </div>
              <h1 className="mt-4 font-display text-5xl leading-[0.95] text-ivory sm:text-6xl">
                {vehicle.model}
              </h1>
              <p className="mt-3 text-lg text-ivory/55">
                {[vehicle.variant, vehicle.year].filter(Boolean).join(" · ")}
              </p>

              <div className="mt-8 border-y border-line py-6">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/45">
                  {t.vehicle.price}
                </p>
                <p
                  className={cn(
                    "mt-2 font-display text-4xl",
                    vehicle.price === null ? "italic text-ivory/85" : "text-gold-soft",
                    sold && "text-ivory/40 line-through decoration-1",
                  )}
                >
                  {text.price}
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/40">{t.vehicle.year}</dt>
                  <dd className="mt-1 text-ivory">{vehicle.year}</dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/40">{t.vehicle.mileage}</dt>
                  <dd className="mt-1 text-ivory">{text.mileage}</dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/40">{t.vehicle.transmission}</dt>
                  <dd className="mt-1 text-ivory">{text.transmission}</dd>
                </div>
              </dl>

              {sold && <p className="mt-8 text-sm italic leading-relaxed text-ivory/60">{t.detail.soldNote}</p>}

              <div className="mt-8 flex flex-col gap-3">
                <ButtonLink href={text.whatsappUrl} data-car={vehicle.slug} variant="gold" size="lg">
                  <WhatsAppIcon className="size-5" />
                  {sold ? t.detail.askSimilar : t.vehicle.inquire}
                </ButtonLink>
                <CompareToggle vehicle={vehicle} variant="button" />
              </div>

              {!sold && (
                <Link
                  href={`/trade-in?car=${vehicle.slug}`}
                  className="group/ti mt-8 flex items-start gap-4 border border-line p-5 transition-colors duration-500 hover:border-gold/60"
                >
                  <Repeat aria-hidden className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.4} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ivory">{t.tradeIn.detailTitle}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ivory/55">
                      {t.tradeIn.detailBody(vehicle.model)}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      {t.tradeIn.cta}
                      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover/ti:translate-x-1" strokeWidth={1.6} />
                    </span>
                  </span>
                </Link>
              )}
              <p className="mt-6 text-xs leading-relaxed text-ivory/35">{t.detail.disclaimer}</p>
            </div>
          </aside>
        </div>

        {/* Details */}
        <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="eyebrow">{t.detail.overview}</h2>
              <p className="mt-6 font-display text-3xl leading-snug text-ivory/90 sm:text-[2.2rem]">
                {text.description}
              </p>
            </Reveal>

            <Reveal className="mt-16">
              <h2 className="eyebrow">{t.detail.specifications}</h2>
              <div className="mt-6">
                <VehicleSpecifications vehicle={vehicle} />
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-14 lg:col-span-5">
            <Reveal>
              <h2 className="eyebrow">{t.detail.condition}</h2>
              <p className="mt-6 text-base leading-relaxed text-ivory/65">{text.condition}</p>
            </Reveal>
            <Reveal>
              <h2 className="eyebrow">{t.detail.features}</h2>
              <ul className="mt-6 flex flex-col">
                {text.features.map((f) => (
                  <li key={f} className="flex items-center gap-4 border-b border-line py-4 text-sm text-ivory/80">
                    <Check aria-hidden className="size-4 shrink-0 text-gold" strokeWidth={1.6} />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-28 border-t border-line pt-20">
          <Container>
            <h2 id="related-title" className="headline text-4xl text-ivory sm:text-5xl">
              {t.detail.related}
            </h2>
            <VehicleGrid vehicles={related} className="mt-12" />
          </Container>
        </section>
      )}
    </article>
  );
}
