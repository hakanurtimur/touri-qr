"use client";

import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { useEffect, useRef } from "react";
import {
  DEFAULT_CAMERA_POSITION,
  DEFAULT_CAMERA_TARGET,
  HADRIAN_STORIES,
} from "./hadrian-stories";
import type { StoryKey, Vec3 } from "./hadrian-stories";

interface CameraRigProps {
  selectedKey: StoryKey | null;
  focusTargets: Partial<Record<StoryKey, Vec3>>;
  resetVersion: number;
  reducedMotion: boolean;
}

export function CameraRig({
  selectedKey,
  focusTargets,
  resetVersion,
  reducedMotion,
}: CameraRigProps) {
  const controls = useRef<CameraControlsImpl>(null);

  useEffect(() => {
    const instance = controls.current;
    if (!instance) return;

    if (!selectedKey || !focusTargets[selectedKey]) {
      void instance.setLookAt(
        ...DEFAULT_CAMERA_POSITION,
        ...DEFAULT_CAMERA_TARGET,
        !reducedMotion,
      );
      return;
    }

    const target = focusTargets[selectedKey];
    const offset = HADRIAN_STORIES[selectedKey].cameraOffset;
    void instance.setLookAt(
      target[0] + offset[0],
      target[1] + offset[1],
      target[2] + offset[2],
      target[0],
      target[1],
      target[2],
      !reducedMotion,
    );
  }, [focusTargets, reducedMotion, resetVersion, selectedKey]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={7}
      maxDistance={30}
      minPolarAngle={Math.PI * 0.12}
      maxPolarAngle={Math.PI * 0.48}
      truckSpeed={0}
      smoothTime={0.7}
    />
  );
}
