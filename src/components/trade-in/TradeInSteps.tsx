"use client";

import { useDictionary } from "@/i18n/locale-store";
import { cn } from "@/components/ui/cn";

/** The three trade-in steps, numbered. */
export function TradeInSteps({ className }: { className?: string }) {
  const t = useDictionary();
  return (
    <ol className={cn("flex flex-col", className)}>
      {t.tradeIn.steps.map((step, i) => (
        <li key={step.title} className="flex gap-6 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0">
          <span aria-hidden className="font-display text-3xl leading-none text-gold/80">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-base font-semibold text-ivory">{step.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ivory/55">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
