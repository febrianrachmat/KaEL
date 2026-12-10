"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useDictionary } from "@/i18n/locale-store";
import { useIsClient, useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/components/ui/cn";
import { brandify } from "@/components/ui/brandify";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Full-width cinematic teaser.
 *
 * Plays `siteConfig.media.teaserVideo` (muted, inline, looping) while in view.
 * Until a video is supplied, the poster image is shown with a slow camera drift.
 * On phones a lighter `teaserVideoMobile` is used when available, and the
 * poster is used when the visitor prefers reduced motion or data saving.
 */
export function VideoShowcase() {
  const t = useDictionary();
  const section = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isClient = useIsClient();
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const { teaserVideo, teaserVideoMobile, teaserPoster } = siteConfig.media;
  const saveData =
    isClient &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const src = isMobile ? (teaserVideoMobile ?? teaserVideo) : teaserVideo;
  const useVideo = isClient && !!src && !reducedMotion && !saveData;

  // Play only while visible.
  useEffect(() => {
    const video = videoRef.current;
    if (!useVideo || !video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [useVideo, userPaused]);

  // The frame opens up as it scrolls into view.
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        "[data-film-frame]",
        { clipPath: "inset(10% 8% 10% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top 85%", end: "top 15%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-film-line]",
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: section.current, start: "top 45%", end: "top 5%", scrub: true },
        },
      );
    },
    { scope: section, dependencies: [reducedMotion] },
  );

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <section ref={section} id="film" aria-labelledby="film-title" className="relative bg-obsidian">
      <div data-film-frame className="grain relative h-[85svh] min-h-[520px] overflow-hidden sm:h-[100svh]">
        {useVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src ?? undefined}
            poster={teaserPoster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        ) : (
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <Image
              src={teaserPoster}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover motion-safe:animate-[kenburns_24s_ease-in-out_infinite_alternate]"
            />
          </div>
        )}

        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/45 to-obsidian" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(9,10,11,0.85)_100%)]" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
          <p data-film-line className="eyebrow mb-8">
            {brandify(t.video.eyebrow)}
          </p>
          <h2 id="film-title" className="headline text-[clamp(2.3rem,5vw,5.4rem)] text-ivory">
            <span data-film-line className="block">
              {t.headlines.video[0]}
            </span>
            <span data-film-line className="mt-2 block italic text-gold-soft normal-case sm:mt-3">
              {t.headlines.video[1]}
            </span>
          </h2>
          <p data-film-line className="mt-8 max-w-md text-sm text-ivory/55 sm:text-base">
            {t.video.caption}
          </p>
        </div>

        {useVideo && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? t.video.pause : t.video.play}
            className={cn(
              "absolute bottom-6 right-5 z-10 inline-flex size-12 items-center justify-center border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold sm:bottom-10 sm:right-10",
            )}
          >
            {playing ? <Pause className="size-4" strokeWidth={1.5} /> : <Play className="size-4" strokeWidth={1.5} />}
          </button>
        )}
      </div>
    </section>
  );
}
