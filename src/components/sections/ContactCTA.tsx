"use client";

import Image from "next/image";
import { useDictionary } from "@/i18n/locale-store";
import { generalInquiryUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function ContactCTA() {
  const t = useDictionary();
  return (
    <section data-placement="home-cta" aria-labelledby="cta-title" className="grain relative isolate overflow-hidden border-t border-line bg-obsidian py-32 sm:py-44">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-35">
        <Image src="/images/teaser-poster.svg" alt="" fill unoptimized sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian" />
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <p className="eyebrow">{t.cta.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="cta-title" className="headline mt-7 max-w-5xl text-[2.6rem] text-ivory sm:text-6xl lg:text-[5.6rem]">
            {t.headlines.cta}
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-lg text-base text-ivory/60 sm:text-lg">{t.cta.support}</p>
        </Reveal>
        <Reveal delay={0.24} className="mt-12 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={generalInquiryUrl(t.whatsapp)} variant="gold" size="lg">
            <WhatsAppIcon className="size-5" />
            {t.cta.primary}
          </ButtonLink>
          <ButtonLink href="/collection" variant="outline" size="lg">
            {t.cta.secondary}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
