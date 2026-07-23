"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, type RefObject } from "react";
import { HeroCameraRig } from "./HeroCameraRig";
import { HeroModel } from "./HeroModel";

type HeroCanvasProps = {
  progressRef: RefObject<number>;
};

export default function HeroCanvas({ progressRef }: HeroCanvasProps) {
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
    >
      <fog attach="fog" args={["#081018", 17, 37]} />
      <hemisphereLight args={["#d9ecf2", "#34271e", 1.7]} />
      <directionalLight color="#ffe4bd" intensity={3.2} position={[8, 12, 9]} />
      <pointLight color="#67e8f9" intensity={18} position={[-7, 4, 7]} />

      <Suspense fallback={null}>
        <HeroModel progressRef={progressRef} />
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

      <HeroCameraRig progressRef={progressRef} />
    </Canvas>
  );
}
