"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import { cn } from "@/components/ui/cn";
import { getPhotoCredit } from "@/data/photoCredits";
import { VehicleImage } from "./VehicleImage";

type Props = { images: string[]; alt: string; demo?: boolean };

/** Large image with crossfade, previous/next controls, thumbnails and arrow-key support. */
export function VehicleGallery({ images, alt, demo }: Props) {
  const t = useDictionary();
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (i: number) => setIndex((i + count) % count);
  const credit = getPhotoCredit(images[index]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.detail.gallery}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      <div className="group/gal relative aspect-[16/10] overflow-hidden bg-graphite">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={images[index]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <VehicleImage
              src={images[index]}
              alt={`${alt} (${index + 1}/${count})`}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4">
          {demo ? (
            <span className="bg-obsidian/70 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60">
              {t.vehicle.demo}
            </span>
          ) : (
            <span />
          )}
          <span className="bg-obsidian/70 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.2em] text-ivory/70">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={t.detail.previous}
              className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-obsidian/60 text-ivory/80 backdrop-blur transition hover:border-gold hover:text-gold sm:opacity-0 sm:group-hover/gal:opacity-100 sm:focus-visible:opacity-100"
            >
              <ChevronLeft className="size-5" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={t.detail.next}
              className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-obsidian/60 text-ivory/80 backdrop-blur transition hover:border-gold hover:text-gold sm:opacity-0 sm:group-hover/gal:opacity-100 sm:focus-visible:opacity-100"
            >
              <ChevronRight className="size-5" strokeWidth={1.4} />
            </button>
          </>
        )}
      </div>

      {credit && (
        <p className="mt-2 text-right text-[0.68rem] leading-relaxed text-ivory/55">
          {t.detail.photo}:{" "}
          <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-gold hover:underline">
            {credit.author}
          </a>
          {" · "}
          <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline-offset-2 hover:text-gold hover:underline">
            {credit.license}
          </a>
          {" · Wikimedia Commons"}
        </p>
      )}

      {count > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t.detail.showImage(i + 1)}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-[16/10] w-full overflow-hidden bg-graphite transition-opacity duration-300",
                  i === index ? "opacity-100 outline outline-1 outline-offset-2 outline-gold" : "opacity-50 hover:opacity-90",
                )}
              >
                <VehicleImage src={src} alt="" fill sizes="160px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
