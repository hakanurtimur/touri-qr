"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { Mesh, Object3D } from "three";

interface RouteModelProps {
  model: string;
}

function cloneScene(scene: Object3D) {
  return scene.clone(true);
}

export function RouteModel({ model }: RouteModelProps) {
  const path = `/models/${model}`;
  const gltf = useGLTF(path);
  const scene = useMemo(() => cloneScene(gltf.scene), [gltf.scene]);

  useEffect(() => {
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) {
        return;
      }

      object.castShadow = true;
      object.receiveShadow = true;
    });
  }, [scene]);

  return <primitive object={scene} dispose={null} />;
}
