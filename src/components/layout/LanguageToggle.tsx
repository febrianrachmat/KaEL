"use client";

import { locales } from "@/i18n/dictionary";
import { setLocale, useDictionary, useLocale } from "@/i18n/locale-store";
import { cn } from "@/components/ui/cn";

export function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useDictionary();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center text-[0.68rem] font-semibold tracking-[0.2em]", className)}
    >
      {locales.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-2 h-3 w-px bg-ivory/25" />}
          <button
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={locale === code}
            lang={code}
            className={cn(
              "uppercase transition-colors duration-300",
              locale === code ? "text-gold" : "text-ivory/50 hover:text-ivory",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}
