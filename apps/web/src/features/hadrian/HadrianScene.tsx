"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useState } from "react";
import { CameraRig } from "./CameraRig";
import { DEFAULT_CAMERA_POSITION } from "./hadrian-stories";
import type { StoryKey, Vec3 } from "./hadrian-stories";
import { HadrianModel } from "./HadrianModel";
import type { ModelReadyPayload } from "./HadrianModel";

interface HadrianSceneProps {
  selectedKey: StoryKey | null;
  visitedKeys: readonly StoryKey[];
  showHotspots: boolean;
  resetVersion: number;
  reducedMotion: boolean;
  onSelect: (key: StoryKey) => void;
  onDeselect: () => void;
  onReady: (availableStories: StoryKey[]) => void;
}

export function HadrianScene(props: HadrianSceneProps) {
  const [focusTargets, setFocusTargets] = useState<Partial<Record<StoryKey, Vec3>>>({});
  const { onReady } = props;
  const handleReady = useCallback(
    ({ availableStories, focusTargets: targets }: ModelReadyPayload) => {
      setFocusTargets(targets);
      onReady(availableStories);
    },
    [onReady],
  );

  return (
    <Canvas
      className="hadrian-canvas"
      camera={{ position: [...DEFAULT_CAMERA_POSITION], fov: 42, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={props.onDeselect}
      fallback={<div className="scene-fallback">WebGL bu cihazda kullanılamıyor.</div>}
    >
      <color attach="background" args={["#0b1018"]} />
      <hemisphereLight args={["#dceeff", "#221b17", 1.35]} />
      <directionalLight position={[8, 12, 10]} intensity={2.2} color="#fff1d6" />
      <Suspense fallback={null}>
        <HadrianModel
          selectedKey={props.selectedKey}
          visitedKeys={props.visitedKeys}
          showHotspots={props.showHotspots}
          onSelect={props.onSelect}
          onReady={handleReady}
        />
      </Suspense>
      <ContactShadows
        position={[0, -0.03, 0]}
        scale={25}
        opacity={0.28}
        blur={2.5}
        far={18}
        resolution={512}
      />
      <CameraRig
        selectedKey={props.selectedKey}
        focusTargets={focusTargets}
        resetVersion={props.resetVersion}
        reducedMotion={props.reducedMotion}
      />
    </Canvas>
  );
}
