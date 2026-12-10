"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CarHandle } from "./AE86Model";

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
      s.velocity = THREE.MathUtils.clamp((dx * DRAG_SPEED) / dt, -MAX_VELOCITY, MAX_VELOCITY);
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

type RigProps = {
  stateRef: RefObject<InteractionState>;
  carRef: RefObject<CarHandle | null>;
  reducedMotion: boolean;
  /** Radians per second while idle. */
  idleSpeed?: number;
  /** Rotate wheels with page scroll. */
  scrollWheels?: boolean;
  children: React.ReactNode;
};

const IDLE_DELAY = 1.4; // seconds after interaction before idle resumes
const IDLE_RAMP = 1.6; // seconds to ease back to full idle speed
const SCROLL_TO_METRES = 0.0035;

/** Applies idle rotation, drag inertia, cursor parallax and scroll-driven wheel spin. */
export function CarRig({
  stateRef,
  carRef,
  reducedMotion,
  idleSpeed = 0.16,
  scrollWheels = true,
  children,
}: RigProps) {
  const yawGroup = useRef<THREE.Group>(null);
  const tiltGroup = useRef<THREE.Group>(null);
  const wheelAngle = useRef(0);

  useFrame((_, rawDelta) => {
    const s = stateRef.current;
    const g = yawGroup.current;
    const tilt = tiltGroup.current;
    if (!s || !g || !tilt) return;
    const delta = Math.min(rawDelta, 0.1);

    if (!s.dragging) {
      // Inertia after a flick, then a smooth return to idle rotation.
      s.yaw += s.velocity * delta;
      s.velocity *= Math.exp(-3.2 * delta);
      if (!reducedMotion) {
        const since = (performance.now() - s.lastInteraction) / 1000;
        const ramp = THREE.MathUtils.clamp((since - IDLE_DELAY) / IDLE_RAMP, 0, 1);
        s.yaw += idleSpeed * THREE.MathUtils.smootherstep(ramp, 0, 1) * delta;
      }
    }
    g.rotation.y = s.yaw;

    // Restrained cursor parallax.
    const px = reducedMotion ? 0 : s.pointerX;
    const py = reducedMotion ? 0 : s.pointerY;
    const k = 1 - Math.exp(-2.5 * delta);
    tilt.rotation.x += (py * 0.035 - tilt.rotation.x) * k;
    tilt.rotation.z += (-px * 0.02 - tilt.rotation.z) * k;
    tilt.position.x += (px * 0.12 - tilt.position.x) * k;

    // Wheels roll with page scroll: angle = distance / radius.
    const handle = carRef.current;
    if (scrollWheels && handle) {
      const target = -(window.scrollY * SCROLL_TO_METRES) / 0.29;
      wheelAngle.current += (target - wheelAngle.current) * (1 - Math.exp(-10 * delta));
      for (const w of [...handle.frontWheels, ...handle.rearWheels]) {
        const base = (w.userData.baseRotation ??= w.rotation[handle.wheelAxis]) as number;
        w.rotation[handle.wheelAxis] = base + wheelAngle.current;
      }
    }
  });

  return (
    <group ref={tiltGroup}>
      <group ref={yawGroup}>{children}</group>
    </group>
  );
}
