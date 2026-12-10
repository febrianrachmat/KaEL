"use client";

/**
 * DOM-side interaction helpers for the 3D car. Deliberately free of three.js
 * imports so the hero can use them without pulling the 3D bundle into the
 * initial page load.
 */

import { useEffect, useRef, type RefObject } from "react";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Light levels a scene can animate (used by the intro). */
export type SceneLevels = {
  /** 0..1 overall studio light. */
  light: number;
  /** 0..1 headlight pop-up and glow. */
  headlights: number;
};

export type IntroTimeline = SceneLevels & {
  /** performance.now() when the sequence started, or null while waiting. */
  start: number | null;
};

/**
 * Shared, mutable interaction state written by DOM pointer handlers and read
 * every frame inside the canvas. Kept out of React state on purpose: nothing
 * here should trigger a re-render.
 */
export type InteractionState = {
  dragging: boolean;
  yaw: number;
  velocity: number;
  lastInteraction: number;
  pointerX: number;
  pointerY: number;
};

export function createInteractionState(initialYaw = -0.55): InteractionState {
  return {
    dragging: false,
    yaw: initialYaw,
    velocity: 0,
    lastInteraction: -Infinity,
    pointerX: 0,
    pointerY: 0,
  };
}

const DRAG_SPEED = 0.0075; // radians per pixel
const MAX_VELOCITY = 6;

/**
 * Pointer handlers for the element wrapping the canvas.
 * - Mouse and touch drag rotate the car horizontally.
 * - The wrapper uses `touch-action: pan-y`, so vertical swipes still scroll the page.
 * - Arrow keys rotate the car when the wrapper is focused.
 */
export function useCarInteraction(stateRef: RefObject<InteractionState>, enabled = true) {
  const last = useRef({ x: 0, t: 0 });

  // Cursor tracking for the subtle parallax (fine pointers only).
  useEffect(() => {
    if (!enabled) return;
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    const onMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s) return;
      s.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      s.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, stateRef]);

  const end = () => {
    const s = stateRef.current;
    if (!s || !s.dragging) return;
    s.dragging = false;
    s.lastInteraction = performance.now();
  };

  return {
    onPointerDown(e: React.PointerEvent<HTMLElement>) {
      const s = stateRef.current;
      if (!enabled || !s) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      s.dragging = true;
      s.velocity = 0;
      s.lastInteraction = performance.now();
      last.current = { x: e.clientX, t: performance.now() };
      if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e: React.PointerEvent<HTMLElement>) {
      const s = stateRef.current;
      if (!s || !s.dragging) return;
      const now = performance.now();
      const dx = e.clientX - last.current.x;
      const dt = Math.max(now - last.current.t, 8) / 1000;
      s.yaw += dx * DRAG_SPEED;
      s.velocity = clamp((dx * DRAG_SPEED) / dt, -MAX_VELOCITY, MAX_VELOCITY);
      s.lastInteraction = now;
      last.current = { x: e.clientX, t: now };
    },
    onPointerUp: end,
    onPointerCancel: end,
    onLostPointerCapture: end,
    onKeyDown(e: React.KeyboardEvent<HTMLElement>) {
      const s = stateRef.current;
      if (!enabled || !s) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        s.velocity = e.key === "ArrowLeft" ? -2.2 : 2.2;
        s.lastInteraction = performance.now();
      }
    },
  };
}

