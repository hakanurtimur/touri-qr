"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, type RefObject } from "react";
import {
  Group,
  Material,
  Mesh,
  type Object3D,
} from "three";
import type { HeroPose } from "./hero-motion";

const HERO_MODEL_PATH = "/models/hadrian-gate.glb";

type HeroModelProps = {
  modelRef: RefObject<Group | null>;
  pose: HeroPose;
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

export function HeroModel({ modelRef, pose }: HeroModelProps) {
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

  return (
    <group
      ref={modelRef}
      position={pose.model.position}
      rotation={pose.model.rotation}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(HERO_MODEL_PATH);
