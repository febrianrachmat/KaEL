"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { markIntroDone, useIntroDone } from "@/lib/introStore";
import { useScrollLock } from "@/lib/useScrollLock";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/components/ui/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Total length of the sequence, in seconds. */
const DURATION = 3.4;
const FADE_MS = 700;
/** Start anyway if the photo is slow to arrive. */
const MAX_WAIT_MS = 1200;

const car = siteConfig.media.heroCar;

/**
 * Fullscreen opening sequence, shown once per browser session on the homepage.
 *
 * In complete darkness the AE86's lights blink awake, the photo rises out of
 * the dark, then the wordmark and tagline
 * arrive. Skippable at any time (button or Escape). Disabled for reduced motion.
 */
export function CinematicIntro() {
  const done = useIntroDone();
  if (done === true) return null;
  // During server render / hydration, keep a plain black cover so the homepage
  // never flashes before the intro decides whether to run.
  if (done === null) return <Cover />;
  return <IntroSequence />;
}

function Cover() {
  return <div data-intro-overlay aria-hidden className="fixed inset-0 z-[70] bg-obsidian" />;
}

function IntroSequence() {
  const t = useDictionary();
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0); // 0 dark, 1 wordmark, 2 tagline
  const [leaving, setLeaving] = useState(false);

  useScrollLock(true);

  const finish = useCallback((fast = false) => {
    setLeaving(true);
    window.setTimeout(() => markIntroDone(), fast ? 450 : FADE_MS);
  }, []);

  const begin = useCallback(() => setStarted(true), []);

  // Starts as soon as the photo has loaded, or after a short grace period.
  useEffect(() => {
    const id = window.setTimeout(begin, MAX_WAIT_MS);
    return () => window.clearTimeout(id);
  }, [begin]);

  useEffect(() => {
    if (!started) return;
    const timers = [
      window.setTimeout(() => setStage(1), 1.3 * 1000),
      window.setTimeout(() => setStage(2), 1.7 * 1000),
      window.setTimeout(() => finish(), DURATION * 1000 - FADE_MS),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [started, finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish]);

  return (
    <div
      data-intro-overlay
      role="dialog"
      aria-modal="true"
      aria-label={`${siteConfig.name}. ${siteConfig.tagline}`}
      className={cn(
        "fixed inset-0 z-[70] overflow-hidden bg-obsidian transition-opacity ease-luxe",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <Scene started={started} onLoad={begin} />

      {/* Vignette and letterbox bars for a commercial feel */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[7vh] bg-black" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[7vh] bg-black" />

      {/* Wordmark and tagline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[16vh] flex flex-col items-center gap-5 px-6 text-center">
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              key="wordmark"
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="text-[1.6rem] sm:text-[2.2rem]"
            >
              <Wordmark />
            </motion.div>
          )}
          {stage >= 2 && (
            <motion.p
              key="tagline"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ duration: 1.0, ease: EASE }}
              className="font-sans text-[0.7rem] font-semibold uppercase text-gold sm:text-xs"
            >
              {siteConfig.tagline}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button
        autoFocus
        type="button"
        onClick={() => finish(true)}
        className="absolute bottom-[calc(7vh+1.25rem)] right-5 z-10 border border-ivory/20 px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-ivory/70 transition-colors duration-300 hover:border-gold hover:text-gold sm:right-10"
      >
        {t.intro.skip}
      </button>
    </div>
  );
}

/** The reveal itself: the lights blink awake, then the photo rises out of the dark. */
function Scene({ started, onLoad }: { started: boolean; onLoad: () => void }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="relative w-[min(100vw,1400px)] -translate-y-[4vh]"
        style={{ aspectRatio: `${car.width} / ${car.height}` }}
      >
        <motion.div
          // No opacity fade: the photo is painted (in darkness) from the first frame,
          // so browsers count it as the page's main image right away.
          initial={{ scale: 1.08, filter: "brightness(0)" }}
          animate={started ? { scale: 1, filter: "brightness(1)" } : {}}
          transition={{ duration: 1.6, delay: 0.4, ease: EASE }}
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_55%,black_35%,transparent_72%)]"
        >
          <Image src={car.src} alt="" fill priority sizes={car.sizes} onLoad={onLoad} className="object-cover" />
        </motion.div>

        {/* Headlights and fog lights blink awake in the dark */}
        {LIGHTS.map((l, i) => (
          <motion.span
            key={i}
            aria-hidden
            initial={{ opacity: 0 }}
            animate={started ? { opacity: [0, 1, 0.15, 1, 0.9, 0] } : {}}
            transition={{ duration: 1.9, delay: 0.1 + i * 0.05, times: [0, 0.12, 0.2, 0.32, 0.7, 1], ease: "easeInOut" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffe2b0_0%,rgba(255,170,70,0.75)_18%,rgba(255,140,40,0.22)_45%,transparent_70%)]"
            style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.size}%`, aspectRatio: "1" }}
          />
        ))}
      </div>
    </div>
  );
}

/** Positions of the car's lights in the photo, as % of the image box. */
const LIGHTS = [
  { x: 56.5, y: 56.3, size: 6 },
  { x: 73.6, y: 54.4, size: 5 },
  { x: 58.9, y: 70.9, size: 4 },
  { x: 73.4, y: 68.5, size: 3.5 },
  { x: 52.3, y: 59.1, size: 3.5 },
];
