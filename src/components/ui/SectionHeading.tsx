import type { ReactNode } from "react";
import { cn } from "./cn";
import { brandify } from "./brandify";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  support?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  support,
  align = "left",
  as: Tag = "h2",
  className,
  titleClassName,
  id,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="eyebrow flex items-center gap-4">
          <span aria-hidden className="h-px w-8 bg-gold/70" />
          {brandify(eyebrow)}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "headline text-[2.6rem] text-ivory sm:text-6xl lg:text-7xl",
          titleClassName,
        )}
      >
        {brandify(title)}
      </Tag>
      {support && (
        <p
          className={cn(
            "max-w-xl text-base leading-relaxed text-ivory/60 sm:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {support}
        </p>
      )}
    </div>
  );
}
