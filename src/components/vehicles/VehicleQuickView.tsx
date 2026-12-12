"use client";

import Link from "@/components/ui/LocaleLink";
import { useEffect, useId, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useDictionary } from "@/i18n/locale-store";
import { useScrollLock } from "@/lib/useScrollLock";
import type { Vehicle } from "@/types/vehicle";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { VehicleImage } from "./VehicleImage";
import { StatusBadge } from "./StatusBadge";
import { useVehicleText } from "./useVehicleText";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  vehicle: Vehicle | null;
  onClose: () => void;
};

/** Accessible quick-view dialog: Escape, click outside, focus trap, scroll lock. */
export function VehicleQuickView({ vehicle, onClose }: Props) {
  useScrollLock(vehicle !== null);

  // Close if the page is hidden by client-side navigation.
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });
  useLayoutEffect(() => () => closeRef.current(), []);

  return (
    <AnimatePresence>
      {vehicle && <Dialog key={vehicle.id} vehicle={vehicle} onClose={onClose} />}
    </AnimatePresence>
  );
}

function Dialog({ vehicle, onClose }: { vehicle: Vehicle; onClose: () => void }) {
  const t = useDictionary();
  const text = useVehicleText(vehicle);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const specs = [
    { label: t.vehicle.year, value: String(vehicle.year) },
    { label: t.vehicle.mileage, value: text.mileage },
    { label: t.vehicle.transmission, value: text.transmission },
    { label: t.vehicle.fuel, value: text.fuel },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div aria-hidden className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative grid max-h-[92dvh] w-full max-w-5xl overflow-y-auto border border-line bg-graphite md:grid-cols-[1.25fr_1fr]"
      >
        <div className="relative aspect-[16/10] bg-obsidian md:aspect-auto md:min-h-[460px]">
          <VehicleImage
            src={vehicle.images[0]}
            alt={text.name}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
          {vehicle.demo && (
            <span className="absolute left-4 top-4 bg-obsidian/70 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60">
              {t.vehicle.demo}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">{vehicle.brand}</p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.vehicle.close}
              className="-m-2 inline-flex size-10 items-center justify-center text-ivory/70 transition-colors hover:text-gold"
            >
              <X className="size-5" strokeWidth={1.4} />
            </button>
          </div>
          <h2 id={titleId} className="mt-2 font-display text-4xl leading-tight text-ivory">
            {vehicle.model}
            {vehicle.variant && <span className="block text-xl text-ivory/50">{vehicle.variant}</span>}
          </h2>

          <div className="mt-5 flex items-center justify-between gap-4">
            <p className={vehicle.price === null ? "font-display text-2xl italic text-ivory/80" : "font-display text-3xl text-gold-soft"}>
              {text.price}
            </p>
            <StatusBadge status={vehicle.status} label={text.status} />
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-6">
            {specs.map((s) => (
              <div key={s.label}>
                <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/40">{s.label}</dt>
                <dd className="mt-1 text-sm text-ivory">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-ivory/65">{text.description}</p>

          <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
            <ButtonLink href={text.whatsappUrl} data-car={vehicle.slug} variant="gold" className="flex-1 px-4">
              <WhatsAppIcon className="size-4" />
              {vehicle.status === "sold" ? t.detail.askSimilar : t.vehicle.inquire}
            </ButtonLink>
            <ButtonLink href={`/cars/${vehicle.slug}`} variant="outline" className="flex-1 px-4" onClick={onClose}>
              {t.vehicle.viewFullDetails}
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </ButtonLink>
          </div>
          <Link href="/collection" className="sr-only">
            {t.featured.viewAll}
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
