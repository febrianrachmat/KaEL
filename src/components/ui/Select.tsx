import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Native select with the site's styling (keeps native keyboard and mobile pickers). */
export function Select({ className, children, ...rest }: ComponentProps<"select">) {
  return (
    <div className={cn("relative", className)}>
      <select
        className="h-12 w-full cursor-pointer appearance-none border border-line-strong bg-obsidian pl-4 pr-10 text-sm text-ivory transition-colors hover:border-ivory/40 focus:border-gold focus:outline-none"
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ivory/55"
        strokeWidth={1.5}
      />
    </div>
  );
}

export function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/55"
    >
      {children}
    </label>
  );
}
