"use client";

import Link from "@/components/ui/LocaleLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Plus, X } from "lucide-react";
import { getVehicleBySlug } from "@/data/vehicles";
import { useDictionary } from "@/i18n/locale-store";
import { stripLocale } from "@/i18n/paths";
import {
  COMPARE_FULL_EVENT,
  COMPARE_MAX,
  clearCompare,
  removeFromCompare,
  useCompare,
} from "@/lib/compareStore";
import { vehicleDisplayName } from "@/lib/whatsapp";
import type { Vehicle } from "@/types/vehicle";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { VehicleImage } from "@/components/vehicles/VehicleImage";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Bar at the bottom of the screen while cars are selected for comparison.
 * Hidden on the compare page itself.
 */
export function CompareTray() {
  const t = useDictionary();
  const pathname = usePathname();
  const selected = useCompare()
    .map(getVehicleBySlug)
    .filter((v): v is Vehicle => Boolean(v));
  const visible = selected.length > 0 && stripLocale(pathname).path !== "/compare";
  const [fullNotice, setFullNotice] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onFull = () => {
      setFullNotice(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFullNotice(false), 4000);
    };
    window.addEventListener(COMPARE_FULL_EVENT, onFull);
    return () => {
      window.removeEventListener(COMPARE_FULL_EVENT, onFull);
      window.clearTimeout(timer);
    };
  }, []);

  // Lets the floating WhatsApp button and the page bottom make room for the bar.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.setAttribute("data-compare-tray", "");
    else root.removeAttribute("data-compare-tray");
    return () => root.removeAttribute("data-compare-tray");
  }, [visible]);

  const ready = selected.length >= 2;
  const status = fullNotice
    ? t.compare.full(COMPARE_MAX)
    : ready
      ? t.compare.count(selected.length, COMPARE_MAX)
      : t.compare.needMore;

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label={t.compare.trayLabel}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-graphite/95 backdrop-blur-md"
        >
          <Container className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:flex-nowrap sm:gap-6 sm:py-4">
            <ul className="flex shrink-0 gap-2">
              {Array.from({ length: COMPARE_MAX }, (_, i) => {
                const v = selected[i];
                if (!v) {
                  return (
                    <li key={`empty-${i}`} className="hidden sm:block">
                      <Link
                        href="/collection"
                        aria-label={t.compare.addAnother}
                        className="flex h-10 w-16 items-center justify-center border border-dashed border-ivory/20 text-ivory/35 transition-colors hover:border-gold hover:text-gold"
                      >
                        <Plus aria-hidden className="size-4" strokeWidth={1.5} />
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={v.slug} className="group/slot relative h-10 w-14 bg-obsidian sm:w-16">
                    <VehicleImage src={v.images[0]} alt="" fill sizes="64px" className="object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFromCompare(v.slug)}
                      aria-label={t.compare.remove(vehicleDisplayName(v))}
                      className="absolute -right-1.5 -top-1.5 inline-flex size-5 items-center justify-center rounded-full bg-obsidian text-ivory/80 ring-1 ring-ivory/25 transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      <X aria-hidden className="size-3" strokeWidth={2} />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* On phones the status gets its own line, and only when it says something useful. */}
            <p
              role="status"
              className={cn(
                "order-last basis-full text-xs leading-snug sm:order-none sm:min-w-0 sm:flex-1 sm:basis-auto",
                fullNotice ? "text-gold-soft" : "text-ivory/60",
                ready && !fullNotice && "sr-only sm:not-sr-only",
              )}
            >
              {status}
            </p>

            <span aria-hidden className="flex-1 sm:hidden" />
            <button
              type="button"
              onClick={clearCompare}
              className="hidden shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ivory/50 transition-colors hover:text-gold sm:inline"
            >
              {t.compare.clear}
            </button>
            {ready ? (
              <Link href="/compare" className={buttonClasses("gold", "sm", "shrink-0 px-4 sm:px-5")}>
                <span className="sm:hidden">{t.compare.add}</span>
                <span className="hidden sm:inline">{t.compare.open}</span>
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.6} />
              </Link>
            ) : (
              <button type="button" disabled className={buttonClasses("gold", "sm", "shrink-0 px-4 sm:px-5")}>
                <span className="sm:hidden">{t.compare.add}</span>
                <span className="hidden sm:inline">{t.compare.open}</span>
              </button>
            )}
          </Container>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
