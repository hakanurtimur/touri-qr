"use client";

import { useFrame } from "@react-three/fiber";
import type { RefObject } from "react";
import { Vector3 } from "three";
import { getHeroPose } from "./hero-motion";

type HeroCameraRigProps = {
  progressRef: RefObject<number>;
};

const lookTarget = new Vector3();

export function HeroCameraRig({ progressRef }: HeroCameraRigProps) {
  useFrame(({ camera }) => {
    const pose = getHeroPose(progressRef.current);

    camera.position.set(...pose.camera.position);
    lookTarget.set(...pose.camera.target);
    camera.lookAt(lookTarget);
    camera.updateMatrixWorld();
  });

  return null;
}
