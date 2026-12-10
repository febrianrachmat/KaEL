import type { ReactNode } from "react";
import { Container } from "./Container";
import { brandify } from "./brandify";

/** Editorial header used by inner pages. */
export function PageHeader({
  eyebrow,
  title,
  support,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  support?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line pb-16 pt-[calc(var(--nav-height)+4.5rem)] sm:pb-20 sm:pt-[calc(var(--nav-height)+6.5rem)]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_20%_0%,#1f2225_0%,#0d0e10_55%,#090a0b_100%)]"
      />
      <Container>
        <p className="eyebrow flex items-center gap-4">
          <span aria-hidden className="h-px w-8 bg-gold/70" />
          {brandify(eyebrow)}
        </p>
        <h1 className="headline mt-6 text-[2.9rem] text-ivory sm:text-7xl lg:text-[6.5rem]">{brandify(title)}</h1>
        {support && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/60 sm:text-lg">{support}</p>
        )}
        {children}
      </Container>
    </header>
  );
}
