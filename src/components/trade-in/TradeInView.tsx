"use client";

import { Suspense } from "react";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { TradeInForm } from "./TradeInForm";
import { TradeInSteps } from "./TradeInSteps";

export function TradeInView() {
  const t = useDictionary();
  return (
    <>
      <PageHeader eyebrow={t.tradeIn.eyebrow} title={t.headlines.tradeIn} support={t.tradeIn.support} />
      <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="eyebrow">{t.tradeIn.stepsTitle}</h2>
          <TradeInSteps className="mt-8" />
        </div>
        <div className="lg:col-span-8">
          {/* Reads ?car= from the URL, so it renders inside its own boundary. */}
          <Suspense fallback={<div aria-hidden className="h-[38rem] animate-pulse border border-line bg-graphite/40" />}>
            <TradeInForm />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
