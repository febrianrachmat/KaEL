"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/locale-store";

/** Keeps <html lang> in sync with the active language. */
export function HtmlLang() {
  const locale = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
