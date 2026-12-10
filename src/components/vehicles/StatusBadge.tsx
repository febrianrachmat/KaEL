import { cn } from "@/components/ui/cn";
import type { VehicleStatus } from "@/types/vehicle";

export function StatusBadge({
  status,
  label,
  className,
}: {
  status: VehicleStatus;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em]",
        status === "available" ? "text-ivory/80" : "text-ivory/40",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", status === "available" ? "bg-gold" : "bg-ivory/30")}
      />
      {label}
    </span>
  );
}
