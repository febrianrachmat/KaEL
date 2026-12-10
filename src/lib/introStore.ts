"use client";

import { useSyncExternalStore } from "react";

/**
 * Tracks whether the cinematic intro has finished for this browser session.
 * The hero waits for it before mounting its own 3D canvas.
 */

export const INTRO_STORAGE_KEY = "kael-intro-seen";

const listeners = new Set<() => void>();
let done: boolean | null = null;

function initial(): boolean {
  if (document.documentElement.dataset.intro === "seen") return true;
  try {
    if (window.sessionStorage.getItem(INTRO_STORAGE_KEY)) return true;
  } catch {
    // ignore
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getSnapshot() {
  if (done === null) done = initial();
  return done;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function markIntroDone() {
  done = true;
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // ignore
  }
  document.documentElement.dataset.intro = "seen";
  listeners.forEach((l) => l());
}

/** `null` on the server / during hydration, then the real value. */
export function useIntroDone(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, getSnapshot, () => null);
}
