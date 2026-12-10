"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { hasWebGL, useIsLowPowerDevice } from "@/lib/hooks";
import { markIntroDone, useIntroDone } from "@/lib/introStore";
import { useScrollLock } from "@/lib/useScrollLock";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/components/ui/cn";
import { createInteractionState, type IntroTimeline } from "@/components/three/interaction";

const AE86Scene = dynamic(() => import("@/components/three/AE86Scene"), {
  ssr: false,
  loading: () => null,
});

const EASE = [0.22, 1, 0.36, 1] as const;

/** Total length of each version, in seconds. */
const DURATION = { full: 6.6, lite: 4.6 };
const FADE_MS = 900;

/**
 * Fullscreen opening sequence, shown once per browser session on the homepage.
 *
 * Full version (desktop with WebGL): the 3D AE86 in darkness, pop-up headlights
 * wake up, studio light reveals the silhouette while the camera pulls back,
 * then the wordmark and tagline. Lite version (mobile / no WebGL): the same
 * story told with CSS light and the silhouette illustration.
 *
 * Skippable at any time (button or Escape). Disabled for reduced motion.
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
  const lowPower = useIsLowPowerDevice();
  const [full] = useState(() => hasWebGL() && !lowPower);
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0); // 0 dark, 1 wordmark, 2 tagline
  const [leaving, setLeaving] = useState(false);
  const timelineRef = useRef<IntroTimeline>({ start: null, light: 0, headlights: 0 });
  const interactionRef = useRef(createInteractionState(-0.32));
  const skipRef = useRef<HTMLButtonElement>(null);

  useScrollLock(true);

  const finish = useCallback((fast = false) => {
    setLeaving(true);
    window.setTimeout(() => markIntroDone(), fast ? 450 : FADE_MS);
  }, []);

  const begin = useCallback(() => {
    if (timelineRef.current.start !== null) return;
    timelineRef.current.start = performance.now();
    setStarted(true);
  }, []);

  // The lite intro starts immediately; the 3D intro starts on its first frame,
  // or after a short grace period if the model is slow to load.
  useEffect(() => {
    const id = window.setTimeout(begin, full ? 2500 : 50);
    return () => window.clearTimeout(id);
  }, [full, begin]);

  useEffect(() => {
    if (!started) return;
    const total = full ? DURATION.full : DURATION.lite;
    const timers = [
      window.setTimeout(() => setStage(1), (full ? 3.2 : 1.6) * 1000),
      window.setTimeout(() => setStage(2), (full ? 4.0 : 2.4) * 1000),
      window.setTimeout(() => finish(), total * 1000 - FADE_MS),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [started, full, finish]);

  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true });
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
      {full ? (
        <div className="absolute inset-0">
          <Suspense fallback={null}>
          <AE86Scene
            interactionRef={interactionRef}
            introRef={timelineRef}
            reducedMotion
            lowPower={false}
            active={!leaving}
            idleSpeed={0}
            onReady={begin}
          />
          </Suspense>
        </div>
      ) : (
        <LiteScene started={started} />
      )}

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
              transition={{ duration: 1.2, ease: EASE }}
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
              transition={{ duration: 1.4, ease: EASE }}
              className="font-sans text-[0.7rem] font-semibold uppercase text-gold sm:text-xs"
            >
              {siteConfig.tagline}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={() => finish(true)}
        className="absolute bottom-[calc(7vh+1.25rem)] right-5 z-10 border border-ivory/20 px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-ivory/70 transition-colors duration-300 hover:border-gold hover:text-gold sm:right-10"
      >
        {t.intro.skip}
      </button>
    </div>
  );
}

/** CSS-only version for phones and devices without WebGL. */
function LiteScene({ started }: { started: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Silhouette slowly emerging once the headlights fade */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={started ? { opacity: 0.7, scale: 1 } : {}}
        transition={{ duration: 2.6, delay: 1.3, ease: EASE }}
        className="absolute inset-x-4 top-[26%] h-[34%]"
      >
        <Image src={siteConfig.media.ae86Fallback} alt="" fill priority unoptimized sizes="100vw" className="object-contain" />
      </motion.div>
      {/* Twin headlights wake up first, head-on, then hand over to the silhouette */}
      <div className="absolute top-[36%] flex w-full justify-center gap-[22vw]">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            initial={{ opacity: 0, scale: 0.4 }}
            animate={started ? { opacity: [0, 1, 0.9, 0], scale: [0.4, 1, 1, 1.25] } : {}}
            transition={{ duration: 2.4, delay: 0.2 + i * 0.12, times: [0, 0.3, 0.65, 1], ease: "easeInOut" }}
            className="block size-24 rounded-full bg-[radial-gradient(circle,#fffaf0_0%,rgba(243,227,191,0.85)_14%,rgba(184,154,104,0.25)_45%,transparent_70%)]"
          />
        ))}
      </div>
    </div>
  );
}
