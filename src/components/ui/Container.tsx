import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}
      {...rest}
    />
  );
}
