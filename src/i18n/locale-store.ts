"use client";

import { createContext, createElement, useContext, type ReactNode } from "react";
import { dictionaries, type Locale } from "./dictionary";

/**
 * The active language comes from the URL (/id/... is Indonesian, everything
 * else English). The [lang] root layout provides it to client components.
 */
const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return createElement(LocaleContext.Provider, { value: locale }, children);
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useDictionary() {
  return dictionaries[useLocale()];
}
