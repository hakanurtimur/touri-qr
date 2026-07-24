"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import type { Group } from "three";
import { writeHeroPose, type HeroPose } from "./hero-motion";

type HeroCameraRigProps = {
  modelRef: RefObject<Group | null>;
  onFirstFrame: () => void;
  pose: HeroPose;
  progressRef: RefObject<number>;
};

export function HeroCameraRig({
  modelRef,
  onFirstFrame,
  pose,
  progressRef,
}: HeroCameraRigProps) {
  const readinessFrameRef = useRef<number | null>(null);
  const hasQueuedReadinessRef = useRef(false);

  useEffect(
    () => () => {
      if (readinessFrameRef.current !== null) {
        window.cancelAnimationFrame(readinessFrameRef.current);
      }
    },
    [],
  );

  useFrame(({ camera }) => {
    const model = modelRef.current;

    if (!model) {
      return;
    }

    writeHeroPose(pose, progressRef.current);

    model.position.set(...pose.model.position);
    model.rotation.set(...pose.model.rotation);
    camera.position.set(...pose.camera.position);
    camera.lookAt(...pose.camera.target);

    if (!hasQueuedReadinessRef.current) {
      hasQueuedReadinessRef.current = true;
      readinessFrameRef.current = window.requestAnimationFrame(onFirstFrame);
    }
  }, -1);

  return null;
}
