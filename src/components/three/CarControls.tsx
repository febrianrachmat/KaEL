"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CarHandle } from "./AE86Model";
import type { InteractionState } from "./interaction";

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
