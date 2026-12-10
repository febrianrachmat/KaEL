"use client";

import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { siteConfig } from "@/config/site";
import { AE86Model, type CarHandle } from "./AE86Model";
import { AE86GLB } from "./AE86GLB";
import { CarRig, type InteractionState } from "./CarControls";

export type SceneLevels = {
  /** 0..1 overall studio light (used by the intro to fade the scene in). */
  light: number;
  /** 0..1 headlight pop-up and glow. */
  headlights: number;
};

type Props = {
  interactionRef: RefObject<InteractionState>;
  reducedMotion: boolean;
  lowPower: boolean;
  /** Pauses rendering when false (e.g. scrolled out of view). */
  active: boolean;
  /** Live-tweakable levels. The hero uses full light; the intro animates them. */
  levelsRef?: RefObject<SceneLevels>;
  /** Replaces the default responsive camera (the intro flies its own camera). */
  cameraRig?: React.ReactNode;
  idleSpeed?: number;
  onReady?: () => void;
};

function Car({ carRef }: { carRef: RefObject<CarHandle | null> }) {
  const url = siteConfig.media.ae86Model;
  return url ? <AE86GLB ref={carRef} url={url} /> : <AE86Model ref={carRef} />;
}

/** Keeps the whole car in frame on any aspect ratio. */
function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * aspect);
    const fitWidth = aspect < 1 ? 5.3 : 5.6;
    const distance = Math.max(7.4, fitWidth / 2 / Math.tan(hfov / 2));
    cam.position.set(0, 1.35 + distance * 0.06, distance);
    cam.lookAt(0, 0.5, 0);
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

/** Applies light levels and headlight state every frame. */
function LevelDriver({
  levelsRef,
  carRef,
}: {
  levelsRef?: RefObject<SceneLevels>;
  carRef: RefObject<CarHandle | null>;
}) {
  const lightsRef = useRef<{ light: THREE.Light; base: number }[] | null>(null);
  useFrame((state) => {
    const light = levelsRef?.current?.light ?? 1;
    const head = levelsRef?.current?.headlights ?? 0;
    if (!lightsRef.current) {
      const found: { light: THREE.Light; base: number }[] = [];
      state.scene.traverse((o) => {
        if ((o as THREE.Light).isLight && o.userData.studio) {
          found.push({ light: o as THREE.Light, base: (o as THREE.Light).intensity });
        }
      });
      lightsRef.current = found;
    }
    for (const entry of lightsRef.current) entry.light.intensity = entry.base * light;
    state.scene.environmentIntensity = 0.05 + light * 0.95;
    carRef.current?.setHeadlights?.(head);
  });
  return null;
}

const STUDIO = { studio: true };

function Studio({ lowPower }: { lowPower: boolean }) {
  return (
    <>
      <ambientLight userData={STUDIO} intensity={0.25} />
      <hemisphereLight userData={STUDIO} args={["#fffaf0", "#151515", 0.9]} />
      <directionalLight userData={STUDIO} position={[4, 7, 5]} intensity={2.2} color="#fff7ea" />
      <directionalLight userData={STUDIO} position={[-4, 3, 6]} intensity={0.9} color="#f1ece2" />
      <spotLight
        userData={STUDIO}
        position={[-6, 3.5, -5]}
        angle={0.5}
        penumbra={1}
        intensity={70}
        color="#e3c99a"
      />
      <Environment resolution={lowPower ? 128 : 256} frames={1}>
        {/* Overhead softbox */}
        <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        {/* Long side strips for reflections along the body */}
        <Lightformer form="rect" intensity={1.6} position={[0, 1.5, 6]} scale={[14, 0.6, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[0, 2.2, -6]} rotation-y={Math.PI} scale={[14, 0.5, 1]} />
        {/* Warm champagne accent */}
        <Lightformer form="rect" color="#b89a68" intensity={1.4} position={[-7, 1.4, 0]} rotation-y={Math.PI / 2} scale={[6, 1.2, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[7, 3, 2]} rotation-y={-Math.PI / 2} scale={2.5} />
      </Environment>
    </>
  );
}

/** Soft gold-tinted floor glow under the car (static texture, no real-time cost). */
function FloorGlow() {
  const [texture] = useState(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, "rgba(184,154,104,0.22)");
      g.addColorStop(0.45, "rgba(184,154,104,0.07)");
      g.addColorStop(1, "rgba(184,154,104,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.002, 0]}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

export default function AE86Scene({
  interactionRef,
  reducedMotion,
  lowPower,
  active,
  levelsRef,
  cameraRig,
  idleSpeed,
  onReady,
}: Props) {
  const carRef = useRef<CarHandle | null>(null);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={lowPower ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 28, near: 0.1, far: 100, position: [0, 1.8, 8] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        // Let the first frame render before revealing the canvas.
        requestAnimationFrame(() => onReady?.());
      }}
    >
      {cameraRig ?? <ResponsiveCamera />}
      <Studio lowPower={lowPower} />
      <LevelDriver levelsRef={levelsRef} carRef={carRef} />
      <Suspense fallback={null}>
        <CarRig stateRef={interactionRef} carRef={carRef} reducedMotion={reducedMotion} idleSpeed={idleSpeed}>
          <Car carRef={carRef} />
        </CarRig>
      </Suspense>
      <FloorGlow />
      <ContactShadows
        position={[0, 0.001, 0]}
        scale={9}
        far={2.4}
        blur={2.6}
        opacity={0.75}
        resolution={lowPower ? 256 : 512}
        frames={Infinity}
        color="#000000"
      />
    </Canvas>
  );
}
