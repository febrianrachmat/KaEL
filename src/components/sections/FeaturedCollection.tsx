"use client";

import { ArrowRight } from "lucide-react";
import { getFeaturedVehicles } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";

export function FeaturedCollection() {
  const t = useDictionary();
  const featured = getFeaturedVehicles(6);

  return (
    <section id="collection" aria-labelledby="featured-title" className="relative bg-obsidian py-28 sm:py-36">
      <Container>
        <Reveal className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            id="featured-title"
            eyebrow={t.featured.eyebrow}
            title={t.headlines.featured}
            support={t.featured.support}
          />
          <ButtonLink href="/collection" variant="ghost" className="self-start whitespace-nowrap lg:self-end">
            {t.featured.viewAll}
            <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" strokeWidth={1.5} />
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.1} className="mt-16 sm:mt-20">
          <VehicleGrid vehicles={featured} />
        </Reveal>
      </Container>
    </section>
  );
}
