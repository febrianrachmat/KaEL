"use client";

/**
 * Procedural Toyota AE86 Sprinter Trueno ("Panda" livery).
 *
 * This is a stylised, hand-built model made from Three.js geometry so the site
 * has a real, interactive 3D car without relying on unlicensed assets.
 * Every part is a separately named object (body, hood, windows, mirrors,
 * pop-up headlights, four wheels), matching what a replacement GLB should provide.
 *
 * To use a licensed GLB instead, set `siteConfig.media.ae86Model` (see README).
 */

import { forwardRef, useImperativeHandle, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

export type CarHandle = {
  /** Wheel spin groups, front pair then rear pair. */
  frontWheels: THREE.Object3D[];
  rearWheels: THREE.Object3D[];
  /** Axis the wheels spin around, in their local space. */
  wheelAxis: "x" | "y" | "z";
  /** 0 = headlights closed and off, 1 = popped up and fully lit. Optional. */
  setHeadlights?: (amount: number) => void;
};

/* ------------------------------------------------------------ dimensions (m) */
const WIDTH = 1.62;
const WHEEL_R = 0.29;
const WHEEL_W = 0.19;
const WHEEL_X = 1.2; // half wheelbase
const WHEEL_Z = 0.68;
const SILL = 0.24;
const ARCH_R = 0.36;
const BEVEL = 0.04;

type P = [number, number];

/** Bottom edge from rear to front with two wheel arches cut out. */
function addArchedBottom(shape: THREE.Shape, fromX: number, toX: number, y: number) {
  const delta = Math.asin((WHEEL_R - y) / ARCH_R);
  const half = ARCH_R * Math.cos(delta);
  shape.lineTo(fromX, y);
  for (const cx of [-WHEEL_X, WHEEL_X]) {
    shape.lineTo(cx - half, y);
    shape.absarc(cx, WHEEL_R, ARCH_R, Math.PI + delta, -delta, true);
  }
  shape.lineTo(toX, y);
}

function polyShape(points: P[]) {
  const s = new THREE.Shape();
  s.moveTo(...points[0]);
  points.slice(1).forEach((p) => s.lineTo(...p));
  s.closePath();
  return s;
}

function extrude(shape: THREE.Shape, width: number, bevel = BEVEL, segments = 4) {
  const depth = Math.max(0.001, width - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segments,
    curveSegments: 28,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/** A thin slab lying along the segment a→b (side view), lifted along its normal. */
function slab(a: P, b: P, width: number, thickness: number, lift: number) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  let nx = -dy / length;
  let ny = dx / length;
  if (ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  return {
    args: [length, thickness, width] as [number, number, number],
    position: [
      (a[0] + b[0]) / 2 + nx * lift,
      (a[1] + b[1]) / 2 + ny * lift,
      0,
    ] as [number, number, number],
    rotation: [0, 0, Math.atan2(dy, dx)] as [number, number, number],
  };
}

/* ------------------------------------------------------------------ profiles */
const SHELL_TOP: P[] = [
  [2.06, SILL],
  [2.13, 0.36],
  [2.13, 0.55],
  [2.08, 0.64],
  [1.95, 0.68],
  [0.72, 0.84],
  [-1.8, 0.89],
  [-2.06, 0.86],
  [-2.13, 0.7],
  [-2.13, 0.36],
  [-2.06, SILL],
];

const CABIN: P[] = [
  [0.74, 0.83],
  [-0.02, 1.29],
  [-0.86, 1.3],
  [-1.88, 0.92],
  [-1.88, 0.84],
];

const WINDOW_FRONT: P[] = [
  [0.62, 0.89],
  [0.0, 1.25],
  [-0.42, 1.255],
  [-0.42, 0.89],
];

const WINDOW_REAR: P[] = [
  [-0.52, 0.89],
  [-0.52, 1.255],
  [-0.84, 1.255],
  [-1.66, 0.945],
  [-1.7, 0.89],
];

function useCarGeometry() {
  return useMemo(() => {
    const shell = new THREE.Shape();
    shell.moveTo(...SHELL_TOP[0]);
    SHELL_TOP.slice(1).forEach((p) => shell.lineTo(...p));
    addArchedBottom(shell, -2.06, 2.06, SILL);
    shell.closePath();

    const band = new THREE.Shape();
    band.moveTo(2.07, SILL - 0.004);
    band.lineTo(2.136, 0.36);
    band.lineTo(2.136, 0.47);
    band.lineTo(-2.136, 0.47);
    band.lineTo(-2.136, 0.36);
    band.lineTo(-2.07, SILL - 0.004);
    addArchedBottom(band, -2.07, 2.07, SILL - 0.004);
    band.closePath();

    const archLiner = new THREE.CylinderGeometry(
      ARCH_R + 0.02, ARCH_R + 0.02, WIDTH - 0.06, 28, 1, true, -Math.PI / 2, Math.PI,
    );
    archLiner.rotateX(Math.PI / 2);
    archLiner.rotateZ(Math.PI); // keep the upper half

    return {
      shell: extrude(shell, WIDTH),
      band: extrude(band, WIDTH + 0.008),
      cabin: extrude(polyShape(CABIN), 1.34, 0.03, 3),
      windowFront: extrude(polyShape(WINDOW_FRONT), 0.004, 0),
      windowRear: extrude(polyShape(WINDOW_REAR), 0.004, 0),
      archLiner,
      tire: new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, WHEEL_W, 40).rotateX(Math.PI / 2),
      tireWall: new THREE.TorusGeometry(WHEEL_R - 0.045, 0.045, 12, 40),
      rim: new THREE.CylinderGeometry(0.19, 0.19, WHEEL_W + 0.004, 32).rotateX(Math.PI / 2),
      rimLip: new THREE.TorusGeometry(0.19, 0.012, 8, 40),
      spoke: new THREE.BoxGeometry(0.03, 0.16, 0.018),
      cap: new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20).rotateX(Math.PI / 2),
    };
  }, []);
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,250,235,1)");
    g.addColorStop(0.18, "rgba(255,236,196,0.75)");
    g.addColorStop(0.5, "rgba(184,154,104,0.18)");
    g.addColorStop(1, "rgba(184,154,104,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function useCarMaterials() {
  return useMemo(
    () => ({
      glow: new THREE.SpriteMaterial({
        map: glowTexture(),
        color: "#ffffff",
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      paint: new THREE.MeshPhysicalMaterial({
        color: "#f6f5f0",
        roughness: 0.2,
        metalness: 0.02,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.3,
      }),
      black: new THREE.MeshPhysicalMaterial({
        color: "#0a0a0b",
        roughness: 0.32,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      }),
      trim: new THREE.MeshStandardMaterial({ color: "#101112", roughness: 0.75 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#1b232b",
        roughness: 0.08,
        metalness: 0.45,
        clearcoat: 1,
        envMapIntensity: 1.6,
      }),
      rubber: new THREE.MeshStandardMaterial({ color: "#0e0e0f", roughness: 0.92 }),
      rim: new THREE.MeshStandardMaterial({ color: "#cfcfcc", metalness: 1, roughness: 0.22 }),
      gold: new THREE.MeshStandardMaterial({ color: "#b89a68", metalness: 1, roughness: 0.3 }),
      liner: new THREE.MeshStandardMaterial({
        color: "#050505",
        roughness: 1,
        side: THREE.DoubleSide,
      }),
      lens: new THREE.MeshStandardMaterial({
        color: "#d9d6cc",
        emissive: new THREE.Color("#fff1cf"),
        emissiveIntensity: 0,
        roughness: 0.2,
      }),
      tail: new THREE.MeshStandardMaterial({
        color: "#4a0b0b",
        emissive: new THREE.Color("#ff2a1a"),
        emissiveIntensity: 0.35,
        roughness: 0.3,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: "#7a4a10",
        emissive: new THREE.Color("#ff9a2a"),
        emissiveIntensity: 0.15,
        roughness: 0.3,
      }),
    }),
    [],
  );
}

type Geo = ReturnType<typeof useCarGeometry>;
type Mat = ReturnType<typeof useCarMaterials>;

function Wheel({
  name,
  position,
  side,
  geo,
  mat,
  spinRef,
}: {
  name: string;
  position: [number, number, number];
  side: 1 | -1;
  geo: Geo;
  mat: Mat;
  spinRef: RefObject<THREE.Group | null>;
}) {
  const face = side * (WHEEL_W / 2 + 0.004);
  return (
    <group name={name} position={position}>
      <group ref={spinRef} name={`${name}_spin`}>
        <mesh geometry={geo.tire} material={mat.rubber} castShadow />
        <mesh geometry={geo.tireWall} material={mat.rubber} position={[0, 0, face * 0.9]} />
        <mesh geometry={geo.rim} material={mat.trim} />
        <mesh geometry={geo.rimLip} material={mat.rim} position={[0, 0, face]} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              geometry={geo.spoke}
              material={mat.rim}
              position={[Math.sin(a) * 0.09, Math.cos(a) * 0.09, face]}
              rotation={[0, 0, -a]}
            />
          );
        })}
        <mesh geometry={geo.cap} material={mat.gold} position={[0, 0, face + side * 0.004]} />
      </group>
    </group>
  );
}

export const AE86Model = forwardRef<CarHandle>(function AE86Model(_, ref) {
  const geo = useCarGeometry();
  const mat = useCarMaterials();
  const flRef = useRef<THREE.Group>(null);
  const frRef = useRef<THREE.Group>(null);
  const rlRef = useRef<THREE.Group>(null);
  const rrRef = useRef<THREE.Group>(null);
  const podLeftRef = useRef<THREE.Group>(null);
  const podRightRef = useRef<THREE.Group>(null);

  useImperativeHandle(
    ref,
    () => ({
      get frontWheels() {
        return [flRef.current, frRef.current].filter(Boolean) as THREE.Object3D[];
      },
      get rearWheels() {
        return [rlRef.current, rrRef.current].filter(Boolean) as THREE.Object3D[];
      },
      wheelAxis: "z" as const,
      setHeadlights(amount: number) {
        const a = THREE.MathUtils.clamp(amount, 0, 1);
        const lift = THREE.MathUtils.smoothstep(a, 0, 0.45);
        const y = THREE.MathUtils.lerp(0.676, 0.8, lift);
        if (podLeftRef.current) podLeftRef.current.position.y = y;
        if (podRightRef.current) podRightRef.current.position.y = y;
        const glow = THREE.MathUtils.smoothstep(a, 0.35, 1);
        mat.lens.emissiveIntensity = glow * 4;
        mat.glow.opacity = glow;
      },
    }),
    [mat],
  );

  const hood = slab([1.95, 0.68], [0.72, 0.84], 1.5, 0.01, BEVEL + 0.004);
  const windshield = slab([0.74, 0.84], [-0.02, 1.29], 1.2, 0.01, 0.034);
  const rearGlass = slab([-0.9, 1.29], [-1.84, 0.93], 1.16, 0.01, 0.034);
  const sideZ = 1.34 / 2 + 0.03 + 0.003;

  return (
    <group name="ae86" dispose={null}>
      {/* Body */}
      <mesh name="body" geometry={geo.shell} material={mat.paint} castShadow receiveShadow />
      <mesh name="body_lower_panda" geometry={geo.band} material={mat.black} castShadow />
      <mesh name="cabin" geometry={geo.cabin} material={mat.paint} castShadow />
      <mesh name="hood_black" material={mat.black} position={hood.position} rotation={hood.rotation}>
        <boxGeometry args={hood.args} />
      </mesh>

      {/* Glass */}
      <mesh name="window_windshield" material={mat.glass} position={windshield.position} rotation={windshield.rotation}>
        <boxGeometry args={windshield.args} />
      </mesh>
      <mesh name="window_rear" material={mat.glass} position={rearGlass.position} rotation={rearGlass.rotation}>
        <boxGeometry args={rearGlass.args} />
      </mesh>
      {[1, -1].map((side) => (
        <group key={side} position={[0, 0, side * sideZ - (side < 0 ? 0.004 : 0)]}>
          <mesh name={`window_front_${side > 0 ? "right" : "left"}`} geometry={geo.windowFront} material={mat.glass} />
          <mesh name={`window_rear_${side > 0 ? "right" : "left"}`} geometry={geo.windowRear} material={mat.glass} />
        </group>
      ))}

      {/* Roof spoiler */}
      <mesh name="spoiler" material={mat.black} position={[-0.93, 1.325, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.2, 0.025, 1.26]} />
      </mesh>

      {/* Mirrors */}
      {[1, -1].map((side) => (
        <mesh key={side} name={`mirror_${side > 0 ? "right" : "left"}`} material={mat.black} position={[0.56, 0.95, side * 0.75]}>
          <boxGeometry args={[0.12, 0.075, 0.07]} />
        </mesh>
      ))}

      {/* Pop-up headlights */}
      {[
        { side: 1, podRef: podRightRef },
        { side: -1, podRef: podLeftRef },
      ].map(({ side, podRef }) => (
        <group
          key={side}
          ref={podRef}
          name={`headlight_${side > 0 ? "right" : "left"}`}
          position={[1.86, 0.676, side * 0.5]}
        >
          <mesh material={mat.black} castShadow>
            <boxGeometry args={[0.22, 0.13, 0.36]} />
          </mesh>
          <mesh material={mat.lens} position={[0.111, 0, 0]}>
            <boxGeometry args={[0.004, 0.09, 0.3]} />
          </mesh>
          <sprite material={mat.glow} position={[0.2, 0, 0]} scale={[1.1, 1.1, 1]} />
        </group>
      ))}

      {/* Front details */}
      <mesh name="grille" material={mat.trim} position={[2.14, 0.57, 0]}>
        <boxGeometry args={[0.01, 0.05, 1.0]} />
      </mesh>
      {[1, -1].map((side) => (
        <mesh key={side} name="turn_signal" material={mat.amber} position={[2.142, 0.42, side * 0.62]}>
          <boxGeometry args={[0.008, 0.05, 0.22]} />
        </mesh>
      ))}

      {/* Rear details */}
      <mesh name="taillights" material={mat.tail} position={[-2.142, 0.7, 0]}>
        <boxGeometry args={[0.012, 0.12, 1.46]} />
      </mesh>
      <mesh name="rear_garnish" material={mat.black} position={[-2.146, 0.7, 0]}>
        <boxGeometry args={[0.008, 0.06, 0.5]} />
      </mesh>

      {/* Wheel arch liners */}
      {[WHEEL_X, -WHEEL_X].map((x) => (
        <mesh key={x} geometry={geo.archLiner} material={mat.liner} position={[x, WHEEL_R, 0]} />
      ))}

      {/* Wheels */}
      <Wheel name="wheel_front_right" position={[WHEEL_X, WHEEL_R, WHEEL_Z]} side={1} geo={geo} mat={mat} spinRef={frRef} />
      <Wheel name="wheel_front_left" position={[WHEEL_X, WHEEL_R, -WHEEL_Z]} side={-1} geo={geo} mat={mat} spinRef={flRef} />
      <Wheel name="wheel_rear_right" position={[-WHEEL_X, WHEEL_R, WHEEL_Z]} side={1} geo={geo} mat={mat} spinRef={rrRef} />
      <Wheel name="wheel_rear_left" position={[-WHEEL_X, WHEEL_R, -WHEEL_Z]} side={-1} geo={geo} mat={mat} spinRef={rlRef} />
    </group>
  );
});

export const AE86_WHEEL_RADIUS = WHEEL_R;
