import { cn } from "./cn";

/** The KaEL MOTORS wordmark. Typeset, no image asset required. */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2 leading-none", className)}>
      <span className="font-display text-[1.65em] font-medium tracking-[0.04em] text-ivory">
        Ka<span className="text-gold">E</span>L
      </span>
      {!compact && (
        <span className="font-sans text-[0.62em] font-semibold uppercase tracking-[0.42em] text-ivory/70">
          Motors
        </span>
      )}
    </span>
  );
}
