"use client";

import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { IntroTimeline } from "./interaction";

const ss = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;

/* Camera path: close on the headlights, then a slow pull back to a 3/4 view. */
const FROM = new THREE.Vector3(5.4, 0.62, 1.6);
const FROM_LOOK = new THREE.Vector3(1.9, 0.72, 0);
const TO = new THREE.Vector3(3.4, 1.55, 7.4);
const TO_LOOK = new THREE.Vector3(0, 0.55, 0);
const pos = new THREE.Vector3();
const look = new THREE.Vector3();

/**
 * Drives the intro: headlights pop up and glow, studio light reveals the
 * silhouette, and the camera pulls back. Lives inside the Canvas.
 */
export function IntroDirector({ timelineRef }: { timelineRef: RefObject<IntroTimeline> }) {
  useFrame(({ camera }) => {
    const tl = timelineRef.current;
    if (!tl) return;
    const t = tl.start === null ? 0 : (performance.now() - tl.start) / 1000;

    // Scene 1: darkness, headlights wake up (0.5s → 2.0s)
    tl.headlights = ss(t, 0.5, 2.0);
    // Scene 2: silhouette reveal with rim light (1.8s → 4.2s), full light for the hand-off
    tl.light = lerp(0, 0.45, ss(t, 1.8, 4.2)) + lerp(0, 0.55, ss(t, 5.0, 6.4));

    const p = THREE.MathUtils.smootherstep(t, 0.2, 6.2);
    pos.lerpVectors(FROM, TO, p);
    look.lerpVectors(FROM_LOOK, TO_LOOK, p);
    camera.position.copy(pos);
    camera.lookAt(look);
  });

  return null;
}
