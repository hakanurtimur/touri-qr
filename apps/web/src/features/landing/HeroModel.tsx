"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  Group,
  Material,
  Mesh,
  type Object3D,
} from "three";
import { getHeroPose } from "./hero-motion";

const HERO_MODEL_PATH = "/models/hadrian-gate.glb";

type HeroModelProps = {
  progressRef: RefObject<number>;
};

function cloneMaterials(root: Object3D) {
  root.traverse((child) => {
    if (!(child instanceof Mesh)) {
      return;
    }

    child.material = Array.isArray(child.material)
      ? child.material.map((material) => material.clone())
      : child.material.clone();
  });
}

function disposeClonedMaterials(root: Object3D) {
  root.traverse((child) => {
    if (!(child instanceof Mesh)) {
      return;
    }

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    materials.forEach((material: Material) => material.dispose());
  });
}

export function HeroModel({ progressRef }: HeroModelProps) {
  const modelRef = useRef<Group>(null);
  const { scene } = useGLTF(HERO_MODEL_PATH);
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    cloneMaterials(clone);
    return clone;
  }, [scene]);

  useEffect(
    () => () => {
      disposeClonedMaterials(clonedScene);
    },
    [clonedScene],
  );

  useFrame(() => {
    const model = modelRef.current;

    if (!model) {
      return;
    }

    const pose = getHeroPose(progressRef.current);
    model.position.set(...pose.model.position);
    model.rotation.set(...pose.model.rotation);
  });

  const initialPose = getHeroPose(0);

  return (
    <group
      ref={modelRef}
      position={initialPose.model.position}
      rotation={initialPose.model.rotation}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(HERO_MODEL_PATH);
