"use client";

import { useSyncExternalStore } from "react";

const mediaSubscribers = new Map<string, (callback: () => void) => () => void>();

/** Stable subscribe function per query so React does not resubscribe each render. */
function subscribeMedia(query: string) {
  let subscribe = mediaSubscribers.get(query);
  if (!subscribe) {
    subscribe = (callback: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    };
    mediaSubscribers.set(query, subscribe);
  }
  return subscribe;
}

/** Reactive media query. Returns `serverValue` during server render and hydration. */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

const noopSubscribe = () => () => {};

/** True once running in the browser (false during SSR and hydration). */
export function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

let scrollY = 0;
const scrollListeners = new Set<() => void>();
function onScroll() {
  scrollY = window.scrollY;
  scrollListeners.forEach((l) => l());
}

function subscribeScroll(callback: () => void) {
  if (scrollListeners.size === 0) {
    window.addEventListener("scroll", onScroll, { passive: true });
    scrollY = window.scrollY;
  }
  scrollListeners.add(callback);
  return () => {
    scrollListeners.delete(callback);
    if (scrollListeners.size === 0) window.removeEventListener("scroll", onScroll);
  };
}

/** Shared passive scroll listener. Returns whether the page is scrolled past `threshold`. */
export function useScrolledPast(threshold: number) {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > threshold,
    () => false,
  );
}

export function getScrollY() {
  return scrollY;
}
