"use client";

import { ArrowRight } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TradeInSteps } from "./TradeInSteps";

/** Homepage invitation to trade in a car. */
export function TradeInBand() {
  const t = useDictionary();
  return (
    <section aria-labelledby="trade-in-title" className="border-t border-line bg-graphite/40 py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              {t.tradeIn.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="trade-in-title" className="headline mt-6 text-[2.6rem] text-ivory sm:text-6xl">
              {t.headlines.tradeIn}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/60">{t.tradeIn.support}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-10">
            <ButtonLink href="/trade-in" variant="outline" size="lg">
              {t.tradeIn.cta}
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
            </ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <TradeInSteps />
        </Reveal>
      </Container>
    </section>
  );
}
