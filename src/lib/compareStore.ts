"use client";

import { useSyncExternalStore } from "react";
import { vehicles } from "@/data/vehicles";

/**
 * Cars picked for the compare page, kept in localStorage on this device only.
 * Stored as slugs; slugs that no longer exist in the inventory are dropped.
 */

export const COMPARE_MAX = 3;
const STORAGE_KEY = "kael-compare";
/** Fired when someone tries to add a car while the list is already full. */
export const COMPARE_FULL_EVENT = "kael-compare-full";

const known = new Set(vehicles.map((v) => v.slug));
const EMPTY: readonly string[] = Object.freeze([]);
const listeners = new Set<() => void>();
let current: readonly string[] | null = null;

function read(): readonly string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return EMPTY;
    const slugs = parsed.filter((s): s is string => typeof s === "string" && known.has(s));
    return Array.from(new Set(slugs)).slice(0, COMPARE_MAX);
  } catch {
    return EMPTY;
  }
}

function write(next: readonly string[]) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage unavailable: the selection still works for this page view
  }
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  if (e.key !== STORAGE_KEY) return;
  current = read();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  if (current === null) current = read();
  return current;
}

const getServerSnapshot = () => EMPTY;

/** Selected slugs, in the order they were added. Empty during server render. */
export function useCompare(): readonly string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Adds or removes a car. Returns false when the list is full and nothing changed. */
export function toggleCompare(slug: string): boolean {
  const list = getSnapshot();
  if (list.includes(slug)) {
    write(list.filter((s) => s !== slug));
    return true;
  }
  if (list.length >= COMPARE_MAX) {
    window.dispatchEvent(new Event(COMPARE_FULL_EVENT));
    return false;
  }
  write([...list, slug]);
  return true;
}

export function removeFromCompare(slug: string) {
  write(getSnapshot().filter((s) => s !== slug));
}

export function clearCompare() {
  write(EMPTY);
}
