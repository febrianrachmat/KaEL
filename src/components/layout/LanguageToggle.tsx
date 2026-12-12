"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, type MouseEvent } from "react";
import { locales, type Locale } from "@/i18n/dictionary";
import { useDictionary, useLocale } from "@/i18n/locale-store";
import { LOCALE_STORAGE_KEY, localizePath, stripLocale } from "@/i18n/paths";
import { cn } from "@/components/ui/cn";
import { trackEvent } from "@/lib/analytics";

/**
 * EN | ID switch. Each option is a real link to the same page in the other
 * language (so search engines can follow it too). The choice is remembered
 * and applied on the visitor's next visit.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const t = useDictionary();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center text-[0.68rem] font-semibold tracking-[0.2em]", className)}
    >
      {/* Reads the URL, so it sits in its own Suspense boundary (prerender friendly). */}
      <Suspense fallback={<Options path={null} />}>
        <CurrentPathOptions />
      </Suspense>
    </div>
  );
}

function CurrentPathOptions() {
  return <Options path={stripLocale(usePathname()).path} />;
}

function Options({ path }: { path: string | null }) {
  const current = useLocale();
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>, code: Locale, href: string) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, code);
    } catch {
      // storage unavailable: the link still works
    }
    if (code === current) return e.preventDefault();
    trackEvent("Language Switched", { to: code, page: stripLocale(window.location.pathname).path });
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    // Keep filters and scroll position when switching language.
    e.preventDefault();
    router.replace(href + window.location.search + window.location.hash, { scroll: false });
  };

  return locales.map((code, i) => {
    const active = current === code;
    const href = localizePath(path ?? "/", code);
    return (
      <span key={code} className="flex items-center">
        {i > 0 && <span aria-hidden className="mx-2 h-3 w-px bg-ivory/25" />}
        <NextLink
          href={href}
          hrefLang={code}
          prefetch={false}
          lang={code}
          aria-current={active ? "true" : undefined}
          onClick={(e) => onClick(e, code, href)}
          className={cn(
            "uppercase transition-colors duration-300",
            active ? "text-gold" : "text-ivory/55 hover:text-ivory",
          )}
        >
          {code}
        </NextLink>
      </span>
    );
  });
}
