"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MoveHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { hasWebGL, useIsClient, useIsLowPowerDevice, usePrefersReducedMotion } from "@/lib/hooks";
import { useIntroDone } from "@/lib/introStore";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { brandify } from "@/components/ui/brandify";
import { createInteractionState, useCarInteraction } from "@/components/three/interaction";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AE86Scene = dynamic(() => import("@/components/three/AE86Scene"), {
  ssr: false,
  loading: () => null,
});

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const t = useDictionary();
  const isClient = useIsClient();
  const reducedMotion = usePrefersReducedMotion();
  const lowPower = useIsLowPowerDevice();
  const introDone = useIntroDone();

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const interactionRef = useRef(createInteractionState());
  const handlers = useCarInteraction(interactionRef, true);

  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  const webgl = isClient && hasWebGL();
  const mount3D = webgl && introDone === true;
  const revealed = introDone === true || introDone === null;

  // Pause the render loop while the hero is off-screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cinematic scroll-out: the car settles back as the next section arrives.
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.to("[data-hero-stage]", {
        yPercent: 14,
        scale: 0.92,
        opacity: 0.35,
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
      className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-obsidian"
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_42%,#26292c_0%,#141618_45%,#090a0b_100%)]"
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
      </div>

      {/* 3D stage */}
      <div
        ref={stage}
        data-hero-stage
        className="absolute inset-x-0 bottom-[18%] top-[30%] z-10 sm:bottom-[12%] sm:top-[24%]"
      >
        <div
          role="img"
          aria-label={t.hero.canvasLabel}
          tabIndex={mount3D ? 0 : -1}
          className={cn(
            "relative h-full w-full touch-pan-y select-none outline-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_12%,#000_78%,transparent_100%)]",
            mount3D && "cursor-grab active:cursor-grabbing",
          )}
          {...(mount3D ? handlers : {})}
        >
          {/* Static fallback while loading, or when WebGL is unavailable */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-[6%] transition-opacity duration-1000 ease-luxe",
              ready ? "opacity-0" : "opacity-100",
            )}
          >
            <Image
              src={siteConfig.media.ae86Fallback}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {mount3D && (
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-luxe",
                ready ? "opacity-100" : "opacity-0",
              )}
            >
              <Suspense fallback={null}>
                <AE86Scene
                  interactionRef={interactionRef}
                  reducedMotion={reducedMotion}
                  lowPower={lowPower}
                  active={inView}
                  onReady={() => setReady(true)}
                />
              </Suspense>
            </div>
          )}
        </div>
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

          <motion.div
            {...appear(0.6)}
            className="hidden items-center gap-10 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ivory/45 lg:flex"
          >
            <span className="flex items-center gap-3">
              <MoveHorizontal className="size-4 text-gold" strokeWidth={1.5} />
              {t.hero.dragHint}
            </span>
            <span className="text-ivory/30">{t.hero.mascot}</span>
          </motion.div>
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
