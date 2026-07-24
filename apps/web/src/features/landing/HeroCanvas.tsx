"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  type ComponentProps,
  type RefObject,
} from "react";
import { Group, WebGLRenderer } from "three";
import { HeroCameraRig } from "./HeroCameraRig";
import { HeroModel } from "./HeroModel";
import type { HeroPose } from "./hero-motion";
import { HERO_WEBGL_ATTRIBUTES } from "./hero-webgl";
import { registerWebGLContextLoss } from "./hero-webgl-events";

type HeroCanvasProps = {
  invalidateRef: RefObject<() => void>;
  onFailure: () => void;
  onReady: () => void;
  pose: HeroPose;
  progressRef: RefObject<number>;
};

type HeroRendererFactory = Extract<
  NonNullable<ComponentProps<typeof Canvas>["gl"]>,
  (...args: never[]) => unknown
>;
type HeroRendererProps = Parameters<HeroRendererFactory>[0];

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

function WebGLContextLossGuard({
  onFailure,
}: {
  onFailure: () => void;
}) {
  const renderer = useThree((state) => state.gl);

  useEffect(
    () => registerWebGLContextLoss(renderer.domElement, onFailure),
    [onFailure, renderer],
  );

  return null;
}

export default function HeroCanvas({
  invalidateRef,
  onFailure,
  onReady,
  pose,
  progressRef,
}: HeroCanvasProps) {
  const modelRef = useRef<Group>(null);
  const createRenderer = useCallback(
    (defaultProps: HeroRendererProps) => {
      try {
        return new WebGLRenderer({
          ...defaultProps,
          ...HERO_WEBGL_ATTRIBUTES,
        });
      } catch (error) {
        window.queueMicrotask(onFailure);
        throw error;
      }
    },
    [onFailure],
  );

  return (
    <Canvas
      camera={{
        fov: 32,
        near: 0.1,
        far: 80,
        position: [8.28, 4.8, 22.8],
      }}
      dpr={[1, 1.5]}
      gl={createRenderer}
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
      <WebGLContextLossGuard onFailure={onFailure} />
      <HeroCameraRig
        modelRef={modelRef}
        onFirstFrame={onReady}
        pose={pose}
        progressRef={progressRef}
      />
    </Canvas>
  );
}
