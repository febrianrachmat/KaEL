"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { useIntroDone } from "@/lib/introStore";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const car = siteConfig.media.heroCar;

type Spec = { label: string; value: string; detail: string };

/**
 * Homepage hero: a still photo of the AE86 on the road, the word "Trueno" set
 * large in front of it, a few facts on either side, and the headline with the
 * two actions underneath. Only the text fades in; the photo does not move.
 *
 * Desktop: the photo fills the screen above the headline and fades into it. Mobile and tablet: the photo is a wide
 * band at the top (so the whole car stays in frame) and the rest follows below.
 */
export function HeroSection() {
  const t = useDictionary();
  const introDone = useIntroDone();
  const revealed = introDone !== false;

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 1, delay, ease: EASE },
  });

  const specs: readonly Spec[] = t.hero.specs;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian lg:min-h-[max(100svh,46rem)]"
    >
      {/* Photo, with the word in front of it */}
      <div className="relative aspect-[5/4] w-full sm:aspect-[16/10] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-[11.5rem] lg:aspect-auto">
        <Image
          src={car.src}
          alt={t.hero.carAlt}
          fill
          priority
          sizes={car.sizes}
          className="-z-10 object-cover"
          style={{ objectPosition: car.focus }}
        />
        <Shade />

        <motion.p
          {...appear(0.05)}
          className="eyebrow absolute inset-x-0 top-[calc(var(--nav-height)+0.75rem)] px-5 text-center max-sm:text-[0.6rem] max-sm:tracking-[0.22em] lg:top-[calc(var(--nav-height)+2rem)]"
        >
          {t.hero.mascot}
        </motion.p>

        <motion.p
          {...appear(0.15)}
          aria-hidden
          className="absolute inset-x-0 top-[47%] -translate-y-1/2 select-none text-center font-display text-[clamp(6rem,30vw,9rem)] font-medium leading-none tracking-[-0.025em] text-ivory/50 [text-shadow:0_8px_40px_rgba(0,0,0,0.35)] sm:text-[clamp(6rem,26vw,14rem)] lg:top-[45%] lg:text-[clamp(8rem,min(24vw,36svh),22rem)]"
        >
          {car.word}
        </motion.p>
      </div>

      {/* Facts beside the car (desktop) */}
      <SpecColumn specs={specs.slice(0, 2)} side="left" label={t.hero.specsLabel} delay={0.45} revealed={revealed} />
      <SpecColumn specs={specs.slice(2)} side="right" label={t.hero.specsLabel} delay={0.55} revealed={revealed} />

      {/* Facts under the photo (mobile and tablet) */}
      <motion.dl
        {...appear(0.35)}
        aria-label={t.hero.specsLabel}
        className="relative mx-auto mt-4 grid w-full max-w-xl grid-cols-2 gap-x-6 gap-y-5 px-5 sm:px-8 lg:hidden"
      >
        {specs.map((s) => (
          <SpecItem key={s.label} spec={s} />
        ))}
      </motion.dl>

      {/* Headline and actions */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-3xl flex-col items-center px-5 pb-10 pt-10 text-center sm:px-8 lg:pb-9 lg:pt-4">
        <motion.h1
          {...appear(0.25)}
          id="hero-title"
          className="headline text-[clamp(2.1rem,8vw,2.6rem)] text-ivory lg:text-[clamp(2.2rem,3vw,3.1rem)]"
        >
          {t.headlines.hero}
        </motion.h1>
        <motion.p
          {...appear(0.35)}
          className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70 sm:text-[0.95rem] lg:max-w-none"
        >
          {t.hero.support}
        </motion.p>
        <motion.div {...appear(0.45)} className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/collection" variant="primary">
            {t.hero.primary}
          </ButtonLink>
          <ButtonLink href="/about" variant="outline">
            {t.hero.secondary}
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}

/** Darkens the photo where text sits: under the navbar, at the sides and at the bottom. */
function Shade() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-obsidian/80 to-transparent" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(9,10,11,0.8)_0%,rgba(9,10,11,0.2)_20%,transparent_34%,transparent_66%,rgba(9,10,11,0.2)_80%,rgba(9,10,11,0.8)_100%)] lg:block" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_50%,rgba(0,0,0,0.35)_100%)]" />
      {/* A warm cast so the photo sits in the brand palette */}
      <div className="absolute inset-0 bg-[#4a3418]/20 mix-blend-multiply" />
      {/* Last, so the photo always ends in the exact page colour */}
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
    </div>
  );
}

function SpecColumn({
  specs,
  side,
  label,
  delay,
  revealed,
}: {
  specs: readonly Spec[];
  side: "left" | "right";
  label: string;
  delay: number;
  revealed: boolean;
}) {
  return (
    <motion.dl
      initial={{ opacity: 0 }}
      animate={{ opacity: revealed ? 1 : 0 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      aria-label={label}
      className={cn(
        "absolute top-[48%] z-10 hidden -translate-y-1/2 flex-col gap-9 lg:flex",
        side === "left" ? "left-10 xl:left-14" : "right-10 text-right xl:right-14",
      )}
    >
      {specs.map((s) => (
        <SpecItem key={s.label} spec={s} align={side} />
      ))}
    </motion.dl>
  );
}

function SpecItem({ spec, align = "left" }: { spec: Spec; align?: "left" | "right" }) {
  return (
    <div>
      <dt
        className={cn(
          "font-display text-[1.4rem] leading-none text-ivory after:mt-3 after:block after:h-px after:w-14 after:bg-gold/70 lg:text-[1.65rem] xl:text-[1.9rem]",
          align === "right" && "after:ml-auto",
        )}
      >
        {spec.label}
      </dt>
      <dd className="mt-3 text-sm leading-snug text-ivory/80">
        {spec.value}
        <span className="block text-ivory/60">{spec.detail}</span>
      </dd>
    </div>
  );
}
