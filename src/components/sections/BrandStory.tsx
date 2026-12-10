"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function BrandStory() {
  const t = useDictionary();
  const imageWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageWrap, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-obsidian py-28 sm:py-40">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              {t.story.eyebrow}
            </p>
            <h2 id="story-title" className="headline mt-6 text-[2.8rem] text-ivory sm:text-6xl lg:text-[5.2rem]">
              {t.headlines.story}
            </h2>
          </Reveal>
          {t.story.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-7 max-w-xl text-base leading-[1.85] text-ivory/65 sm:text-lg">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="mt-10">
            <ButtonLink href="/about" variant="outline">
              {t.story.cta}
            </ButtonLink>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <div ref={imageWrap} className="relative aspect-[4/5] overflow-hidden bg-graphite sm:aspect-[5/4] lg:aspect-[4/5]">
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src="/images/about-detail.svg"
                alt=""
                fill
                unoptimized
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
            <p className="absolute bottom-6 left-6 font-display text-2xl italic text-ivory/80">
              Toyota AE86 · 1985
            </p>
          </div>
        </div>
      </Container>

      <Container className="mt-24 sm:mt-32">
        <ol className="grid gap-px bg-line md:grid-cols-3">
          {t.story.pillars.map((pillar, i) => (
            <li key={pillar.title} className="bg-obsidian py-8 md:px-8 md:first:pl-0">
              <Reveal delay={i * 0.08}>
                <span className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-3xl text-ivory">{pillar.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/55">{pillar.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
