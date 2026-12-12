import Link from "@/components/ui/LocaleLink";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

type Variant = "primary" | "outline" | "gold" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 font-sans font-semibold uppercase tracking-[0.22em] transition-[background-color,color,border-color] duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary: "bg-ivory text-obsidian hover:bg-gold",
  gold: "bg-gold text-obsidian hover:bg-ivory",
  outline:
    "border border-ivory/25 text-ivory hover:border-gold hover:text-gold",
  ghost: "text-ivory hover:text-gold",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.65rem]",
  md: "h-12 px-7 text-[0.68rem]",
  lg: "h-14 px-9 text-[0.72rem]",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], variant !== "ghost" && sizes[size], className);
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & ComponentProps<"button">;

export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps & {
  href: string;
  /** Opens in a new tab with safe rel attributes. Defaults to true for http(s) links. */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">;

export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
  external,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
