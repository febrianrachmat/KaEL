"use client";

/**
 * Loads a licensed GLB/GLTF model in place of the procedural AE86.
 * Enabled by setting `siteConfig.media.ae86Model`. See README → "3D model".
 */

import { forwardRef, useImperativeHandle, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { siteConfig } from "@/config/site";
import type { CarHandle } from "./AE86Model";

export const AE86GLB = forwardRef<CarHandle, { url: string }>(function AE86GLB({ url }, ref) {
  const { scene } = useGLTF(url);
  const options = siteConfig.media.ae86ModelOptions;

  const { root, front, rear } = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    root.updateMatrixWorld(true);
    const pattern = new RegExp(options.wheelPattern, "i");
    // Outermost objects whose name matches the wheel pattern.
    const wheels: THREE.Object3D[] = [];
    root.traverse((o) => {
      if (!pattern.test(o.name)) return;
      let parent = o.parent;
      while (parent) {
        if (pattern.test(parent.name)) return;
        parent = parent.parent;
      }
      wheels.push(o);
    });
    const rotY = new THREE.Matrix4().makeRotationY(options.rotationY);
    const xOf = (o: THREE.Object3D) =>
      o.getWorldPosition(new THREE.Vector3()).applyMatrix4(rotY).x;
    return {
      root,
      front: wheels.filter((w) => xOf(w) > 0),
      rear: wheels.filter((w) => xOf(w) <= 0),
    };
  }, [scene, options.wheelPattern, options.rotationY]);

  useImperativeHandle(
    ref,
    () => ({ frontWheels: front, rearWheels: rear, wheelAxis: options.wheelAxis }),
    [front, rear, options.wheelAxis],
  );

  return (
    <primitive
      object={root}
      scale={options.scale}
      rotation={[0, options.rotationY, 0]}
      position={[0, options.positionY, 0]}
    />
  );
});
