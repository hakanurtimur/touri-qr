"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { Color, Material, Mesh, MeshStandardMaterial, Object3D } from "three";
import type { StoryKey, Vec3 } from "./hadrian-stories";
import { HotspotMarkers } from "./HotspotMarkers";
import { resolveModelContract } from "./model-contract";

export interface ModelReadyPayload {
  availableStories: StoryKey[];
  focusTargets: Partial<Record<StoryKey, Vec3>>;
}

interface HadrianModelProps {
  selectedKey: StoryKey | null;
  visitedKeys: readonly StoryKey[];
  showHotspots: boolean;
  onSelect: (key: StoryKey) => void;
  onReady: (payload: ModelReadyPayload) => void;
}

function cloneMaterial(material: Material) {
  const clone = material.clone();
  if (clone instanceof MeshStandardMaterial) {
    clone.userData.baseEmissive = clone.emissive.getHex();
    clone.userData.baseEmissiveIntensity = clone.emissiveIntensity;
  }
  return clone;
}

function cloneScene(scene: Object3D) {
  const clone = scene.clone(true);
  clone.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.material = Array.isArray(object.material)
      ? object.material.map(cloneMaterial)
      : cloneMaterial(object.material);
  });
  return clone;
}

function setHighlighted(object: Object3D, highlighted: boolean) {
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const material of materials) {
      if (!(material instanceof MeshStandardMaterial)) continue;
      material.emissive.setHex(
        highlighted ? new Color("#67e8f9").getHex() : material.userData.baseEmissive,
      );
      material.emissiveIntensity = highlighted
        ? 0.22
        : material.userData.baseEmissiveIntensity;
    }
  });
}

export function HadrianModel({
  selectedKey,
  visitedKeys,
  showHotspots,
  onSelect,
  onReady,
}: HadrianModelProps) {
  const gltf = useGLTF("/models/hadrian-gate.glb");
  const model = useMemo(() => cloneScene(gltf.scene), [gltf.scene]);
  const contract = useMemo(() => resolveModelContract(model), [model]);

  useEffect(() => {
    if (contract.diagnostics.length > 0) {
      console.warn("[hadrian-model-contract]", contract.diagnostics);
    }
    const focusTargets: Partial<Record<StoryKey, Vec3>> = {};
    for (const key of contract.availableStories) {
      focusTargets[key] = contract.storyNodes[key]?.focus;
    }
    onReady({ availableStories: contract.availableStories, focusTargets });
  }, [contract, onReady]);

  useEffect(() => {
    for (const key of contract.availableStories) {
      const active = key === selectedKey;
      for (const object of contract.storyNodes[key]?.meshes ?? []) {
        setHighlighted(object, active);
      }
    }
  }, [contract, selectedKey]);

  const hotspotPositions: Partial<Record<StoryKey, Vec3>> = {};
  for (const key of contract.availableStories) {
    hotspotPositions[key] = contract.storyNodes[key]?.hotspot;
  }

  return (
    <group>
      <primitive object={model} />
      <HotspotMarkers
        positions={hotspotPositions}
        availableStories={contract.availableStories}
        selectedKey={selectedKey}
        visitedKeys={visitedKeys}
        visible={showHotspots}
        onSelect={onSelect}
      />
    </group>
  );
}

useGLTF.preload("/models/hadrian-gate.glb");
