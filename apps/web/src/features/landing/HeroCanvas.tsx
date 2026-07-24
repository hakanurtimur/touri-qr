"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import {
  Suspense,
  useEffect,
  useRef,
  type RefObject,
} from "react";
import { Group } from "three";
import { HeroCameraRig } from "./HeroCameraRig";
import { HeroModel } from "./HeroModel";
import type { HeroPose } from "./hero-motion";

type HeroCanvasProps = {
  invalidateRef: RefObject<() => void>;
  onReady: () => void;
  pose: HeroPose;
  progressRef: RefObject<number>;
};

const noInvalidate = () => undefined;

function DemandInvalidator({
  invalidateRef,
}: {
  invalidateRef: RefObject<() => void>;
}) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();

    return () => {
      if (invalidateRef.current === invalidate) {
        invalidateRef.current = noInvalidate;
      }
    };
  }, [invalidate, invalidateRef]);

  return null;
}

export default function HeroCanvas({
  invalidateRef,
  onReady,
  pose,
  progressRef,
}: HeroCanvasProps) {
  const modelRef = useRef<Group>(null);

  return (
    <Canvas
      camera={{
        fov: 32,
        near: 0.1,
        far: 80,
        position: [8.28, 4.8, 22.8],
      }}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      fallback={null}
      frameloop="demand"
    >
      <fog attach="fog" args={["#081018", 17, 37]} />
      <hemisphereLight args={["#d9ecf2", "#34271e", 1.7]} />
      <directionalLight color="#ffe4bd" intensity={3.2} position={[8, 12, 9]} />
      <pointLight color="#67e8f9" intensity={18} position={[-7, 4, 7]} />

      <Suspense fallback={null}>
        <HeroModel modelRef={modelRef} pose={pose} />
        <ContactShadows
          position={[0, -4.02, 0]}
          opacity={0.38}
          scale={18}
          blur={2.8}
          far={8}
          resolution={256}
          frames={1}
        />
      </Suspense>

      <DemandInvalidator invalidateRef={invalidateRef} />
      <HeroCameraRig
        modelRef={modelRef}
        onFirstFrame={onReady}
        pose={pose}
        progressRef={progressRef}
      />
    </Canvas>
  );
}
