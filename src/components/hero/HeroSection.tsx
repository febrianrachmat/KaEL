"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { useIntroDone } from "@/lib/introStore";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const car = siteConfig.media.heroCar;
const ratio = car.width / car.height;

/**
 * Sizes shared by the giant word and the car, so the car always overlaps the
 * lower half of the word. The word also shrinks on short screens (laptops with
 * display scaling), and the car never gets smaller than 26rem wide: on a very
 * short screen the hero grows a little past the fold instead.
 *  --word: font size of the word behind the car
 *  --overlap: how far down the word the car starts (share of the font size)
 *  --car:  car width, capped by the screen width and the height left over
 */
const stageVars = {
  "--word": "clamp(5.5rem, min(29vw, 32svh), 21rem)",
  "--car": `min(94vw, 64rem, max(26rem, calc((100svh - 21.5rem - var(--word) * var(--overlap)) * ${ratio.toFixed(3)})))`,
} as CSSProperties;

type Spec = { label: string; value: string; detail: string };

/**
 * Homepage hero: the AE86 standing still in a dark studio, its name set large
 * behind it, a few facts on either side, and the headline with the two actions
 * underneath. Only the text fades in; the car itself does not move.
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
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian pt-[var(--nav-height)]"
    >
      <Backdrop />

      {/* Stage: the word and the car share one grid cell so they overlap */}
      <div style={stageVars} className="relative grid flex-1 place-items-center pt-4 [--overlap:0.7] sm:pt-6 sm:[--overlap:0.56]">
        <div className="col-start-1 row-start-1 flex flex-col items-center self-start">
          <motion.p {...appear(0.05)} className="eyebrow px-5 text-center max-sm:text-[0.6rem] max-sm:tracking-[0.22em]">
            {t.hero.mascot}
          </motion.p>
          <motion.p
            {...appear(0.15)}
            aria-hidden
            className="select-none bg-gradient-to-b from-ivory/70 via-ivory/35 to-ivory/[0.04] bg-clip-text font-display text-[length:var(--word)] font-medium leading-[0.86] tracking-[-0.025em] text-transparent"
          >
            {car.word}
          </motion.p>
        </div>

        <div
          className="relative col-start-1 row-start-1 self-start"
          style={{
            width: "var(--car)",
            aspectRatio: `${car.width} / ${car.height}`,
            marginTop: "calc(1.75rem + var(--word) * var(--overlap))",
          }}
        >
          {/* Floor: a warm pool of light and a soft contact shadow */}
          <div
            aria-hidden
            className="absolute -inset-x-[8%] bottom-[-10%] h-[34%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(184,154,104,0.22),transparent)] blur-2xl"
          />
          <div
            aria-hidden
            className="absolute inset-x-[4%] bottom-[-3%] h-[22%] -rotate-[8deg] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.9),rgba(0,0,0,0.45)_55%,transparent)] blur-md"
          />
          <Image
            src={car.src}
            alt={t.hero.carAlt}
            fill
            priority
            sizes={car.sizes}
            className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Facts beside the car (desktop) */}
        <SpecColumn specs={specs.slice(0, 2)} side="left" label={t.hero.specsLabel} delay={0.45} revealed={revealed} />
        <SpecColumn specs={specs.slice(2)} side="right" label={t.hero.specsLabel} delay={0.55} revealed={revealed} />
      </div>

      {/* Facts under the car (mobile and tablet) */}
      <motion.dl
        {...appear(0.35)}
        aria-label={t.hero.specsLabel}
        className="relative mx-auto mt-6 grid w-full max-w-xl grid-cols-2 gap-x-6 gap-y-5 px-5 sm:px-8 lg:hidden"
      >
        {specs.map((s) => (
          <SpecItem key={s.label} spec={s} />
        ))}
      </motion.dl>

      {/* Headline and actions */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-10 pt-10 text-center sm:px-8 lg:pb-8 lg:pt-3">
        <motion.h1
          {...appear(0.25)}
          id="hero-title"
          className="headline text-[clamp(2.1rem,8vw,2.6rem)] text-ivory lg:text-[clamp(2.2rem,3vw,3.1rem)]"
        >
          {t.headlines.hero}
        </motion.h1>
        <motion.p {...appear(0.35)} className="mt-4 max-w-md text-sm leading-relaxed text-ivory/65 sm:text-[0.95rem] lg:max-w-none">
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

/** Dark studio with a warm light behind the car. Static: no animation. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_42%,#261f16_0%,#14120f_48%,#090a0b_100%)]" />
      {/* Warm glow behind the roofline */}
      <div className="absolute left-1/2 top-[44%] h-[58%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(196,160,104,0.42),rgba(132,92,44,0.18)_55%,transparent)] blur-2xl" />
      {/* Haze coming in from the sides */}
      <div className="absolute -left-[12%] top-[30%] h-[55%] w-[45%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(184,154,104,0.14),transparent)] blur-3xl" />
      <div className="absolute -right-[12%] top-[20%] h-[60%] w-[45%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(184,154,104,0.12),transparent)] blur-3xl" />
      {/* Floor fades back to black */}
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-transparent via-[#0c0b0a]/80 to-obsidian" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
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
        "col-start-1 row-start-1 hidden flex-col gap-9 self-end pb-4 lg:flex",
        side === "left" ? "justify-self-start pl-10 xl:pl-14" : "justify-self-end pr-10 text-right xl:pr-14",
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
          "font-display text-[1.4rem] leading-none text-ivory after:mt-3 lg:text-[1.65rem] after:block after:h-px after:w-14 after:bg-gold/70 xl:text-[1.9rem]",
          align === "right" && "after:ml-auto",
        )}
      >
        {spec.label}
      </dt>
      <dd className="mt-3 text-sm leading-snug text-ivory/80">
        {spec.value}
        <span className="block text-ivory/55">{spec.detail}</span>
      </dd>
    </div>
  );
}
