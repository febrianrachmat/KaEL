"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { useIntroDone } from "@/lib/introStore";
import { ButtonLink } from "@/components/ui/Button";
import { brandify } from "@/components/ui/brandify";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EASE = [0.22, 1, 0.36, 1] as const;
const car = siteConfig.media.heroCar;

export function HeroSection() {
  const t = useDictionary();
  const reducedMotion = usePrefersReducedMotion();
  const introDone = useIntroDone();
  const revealed = introDone === true || introDone === null;

  const section = useRef<HTMLElement>(null);

  // Gentle cursor parallax: the car drifts with the pointer, the headline against it.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const carX = useTransform(sx, (v) => v * 18);
  const carY = useTransform(sy, (v) => v * 10);
  const titleX = useTransform(sx, (v) => v * -10);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  // Cinematic scroll-out: the car rolls forward and settles back as the next section arrives.
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.to("[data-hero-stage]", {
        xPercent: -9,
        yPercent: 10,
        scale: 0.93,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-title]", {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "60% top", scrub: true },
      });
    },
    { scope: section, dependencies: [reducedMotion] },
  );

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    <section
      ref={section}
      id="home"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-obsidian"
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,#2a2d30_0%,#141618_48%,#090a0b_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[34%] bg-gradient-to-b from-transparent via-[#0d0e10] to-obsidian"
      />

      {/* Giant headline sits behind the car */}
      <div
        data-hero-title
        className="pointer-events-none absolute inset-x-0 top-[calc(var(--nav-height)+3vh)] z-0 px-5 text-center sm:top-[16vh]"
      >
        <motion.div style={{ x: titleX }}>
          <motion.p {...appear(0.1)} className="eyebrow mb-5 justify-center sm:mb-7">
            {brandify(t.hero.eyebrow)}
          </motion.p>
          <motion.h1
            {...appear(0.2)}
            id="hero-title"
            className="headline mx-auto max-w-[12ch] text-[clamp(3rem,13vw,4.5rem)] text-ivory sm:max-w-none sm:text-[clamp(3rem,6.4vw,8.25rem)] sm:whitespace-nowrap"
          >
            {t.headlines.hero}
          </motion.h1>
        </motion.div>
      </div>

      {/* Car stage */}
      <div
        data-hero-stage
        className="pointer-events-none absolute inset-x-0 bottom-[32%] top-[37%] z-10 flex items-center justify-center px-3 sm:bottom-[24%] sm:top-[33%] sm:items-end sm:px-10 lg:bottom-[19%] lg:top-[29%] lg:pl-[18%] lg:pr-[4%]"
      >
        <motion.div style={{ x: carX, y: carY }} className="relative h-full w-full max-w-[1040px]">
          <motion.div
            initial={{ opacity: 0, x: "9%", filter: "brightness(0.2) blur(6px)" }}
            animate={
              revealed
                ? { opacity: 1, x: "0%", filter: "brightness(1) blur(0px)" }
                : { opacity: 0, x: "9%", filter: "brightness(0.2) blur(6px)" }
            }
            transition={{ duration: 1.8, delay: 0.25, ease: EASE }}
            className="relative h-full w-full"
          >
            {/* Floor shadow and showroom glow */}
            <div
              aria-hidden
              className="absolute inset-x-[6%] bottom-[2%] h-[16%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.5)_45%,transparent_72%)] blur-md"
            />
            <div
              aria-hidden
              className="absolute inset-x-[12%] bottom-[-6%] h-[22%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(184,154,104,0.16)_0%,transparent_70%)] blur-2xl"
            />

            <Image
              src={car.src}
              alt={t.hero.carAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1040px, 100vw"
              className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
            />

            {/* A soft light sweep across the paintwork, clipped to the car's shape */}
            {!reducedMotion && (
              <div
                aria-hidden
                className="hero-sheen absolute inset-0 mix-blend-soft-light"
                style={{
                  WebkitMaskImage: `url(${car.src})`,
                  maskImage: `url(${car.src})`,
                }}
              />
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-8 sm:px-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <motion.div {...appear(0.45)} className="max-w-md">
            <p className="text-sm leading-relaxed text-ivory/65 sm:text-base">{t.hero.support}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/collection" variant="primary">
                {t.hero.primary}
              </ButtonLink>
              <ButtonLink href="/about" variant="outline">
                {t.hero.secondary}
              </ButtonLink>
            </div>
          </motion.div>

          <motion.p
            {...appear(0.6)}
            className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ivory/40 lg:block"
          >
            {t.hero.mascot}
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#film"
        aria-label={t.hero.scroll}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-ivory/45 transition-colors hover:text-gold lg:flex"
      >
        {t.hero.scroll}
        <span className="relative block h-10 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_cubic-bezier(0.22,1,0.36,1)_infinite] bg-gold" />
        </span>
      </a>
    </section>
  );
}
