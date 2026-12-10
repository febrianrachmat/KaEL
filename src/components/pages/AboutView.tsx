"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function AboutView() {
  const t = useDictionary();
  const a = t.about;

  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={t.headlines.about} />

      <Container className="py-24 sm:py-32">
        <Reveal>
          <p className="max-w-4xl font-display text-3xl leading-snug text-ivory/90 sm:text-[2.6rem] sm:leading-[1.25]">
            {a.intro}
          </p>
        </Reveal>
      </Container>

      <Reveal>
        <div className="relative mx-auto aspect-[16/9] max-w-[1600px] overflow-hidden sm:aspect-[21/9]">
          <Image
            src="/images/about-showroom.svg"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40" />
        </div>
      </Reveal>

      <Container className="grid gap-16 py-24 sm:py-32 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-gold">01</p>
          <h2 className="mt-4 font-display text-4xl text-ivory">{a.philosophyTitle}</h2>
          <p className="mt-6 max-w-lg text-base leading-[1.85] text-ivory/65 sm:text-lg">{a.philosophy}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-gold">02</p>
          <h2 className="mt-4 font-display text-4xl text-ivory">{a.passionTitle}</h2>
          <p className="mt-6 max-w-lg text-base leading-[1.85] text-ivory/65 sm:text-lg">{a.passion}</p>
        </Reveal>
      </Container>

      <section aria-labelledby="approach-title" className="border-t border-line bg-graphite/40 py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-gold">03</p>
            <h2 id="approach-title" className="mt-4 font-display text-4xl text-ivory">
              {a.approachTitle}
            </h2>
          </Reveal>
          <ol className="lg:col-span-8">
            {a.approach.map((item, i) => (
              <li key={item} className="border-b border-line first:border-t">
                <Reveal delay={i * 0.06} className="flex gap-8 py-8">
                  <span className="font-display text-2xl italic text-gold/80">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-relaxed text-ivory/75 sm:text-lg">{item}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
        <Container className="mt-16">
          <ButtonLink href="/collection" variant="primary" size="lg">
            {a.cta}
            <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" strokeWidth={1.5} />
          </ButtonLink>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
