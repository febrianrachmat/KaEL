"use client";

import Link from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/locale-store";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  const t = useDictionary();
  return (
    <Container className="flex min-h-[80dvh] flex-col items-start justify-center pt-[var(--nav-height)]">
      <title>{`${t.notFound.title} · KaEL Motors`}</title>
      <p className="eyebrow">404</p>
      <h1 className="headline mt-6 text-5xl text-ivory sm:text-7xl">{t.notFound.headline}</h1>
      <p className="mt-6 max-w-md text-ivory/60">{t.notFound.body}</p>
      <Link
        href="/collection"
        className="mt-10 inline-flex h-12 items-center border border-ivory/25 px-7 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
      >
        {t.notFound.cta}
      </Link>
    </Container>
  );
}
