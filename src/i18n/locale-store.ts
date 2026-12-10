"use client";

import { useSyncExternalStore } from "react";
import { dictionaries, type Locale } from "./dictionary";

/**
 * Tiny external store for the active language.
 * The choice is remembered in localStorage. First-time visitors whose browser
 * language is Indonesian get Bahasa Indonesia, everyone else gets English.
 */

export const LOCALE_STORAGE_KEY = "kael-lang";

const listeners = new Set<() => void>();
let current: Locale | null = null;

function detect(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "en" || stored === "id") return stored;
  } catch {
    // storage unavailable (private mode, blocked cookies)
  }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

function getSnapshot(): Locale {
  if (current === null) current = detect();
  return current;
}

function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLocale(locale: Locale) {
  current = locale;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // ignore
  }
  document.documentElement.lang = locale;
  listeners.forEach((listener) => listener());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useDictionary() {
  return dictionaries[useLocale()];
}
