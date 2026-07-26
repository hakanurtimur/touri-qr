"use client";

import {
  Bounds,
  Center,
  ContactShadows,
  Html,
  OrbitControls,
  useBounds,
  useGLTF,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useLayoutEffect } from "react";
import { RouteModel } from "./RouteModel";
import styles from "./route-experience.module.css";

interface RouteSceneProps {
  model: string;
  nextModel?: string;
  resetVersion: number;
  reducedMotion: boolean;
  onUseSimpleMode?: () => void;
}

function FitActiveModel({
  revision,
}: {
  revision: string;
}) {
  const bounds = useBounds();

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      bounds.refresh().clip().fit();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [bounds, revision]);

  return null;
}

function SceneLoader() {
  return (
    <Html center>
      <div className={styles.sceneLoader} role="status">
        <span />
        3B durak hazırlanıyor
      </div>
    </Html>
  );
}

function ProgressivePreload({ model }: { model?: string }) {
  useEffect(() => {
    if (model) {
      useGLTF.preload(`/models/${model}`);
    }
  }, [model]);

  return null;
}

export function RouteScene({
  model,
  nextModel,
  resetVersion,
  reducedMotion,
  onUseSimpleMode,
}: RouteSceneProps) {
  return (
    <>
      <Canvas
        aria-label="Seçili Kaleiçi durağının etkileşimli 3B modeli"
        camera={{ position: [10, 7, 14], fov: 40, near: 0.1, far: 2000 }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        shadows
        fallback={
          <div className={styles.sceneUnavailable}>
            <p>WebGL bu cihazda kullanılamıyor.</p>
            {onUseSimpleMode && (
              <button type="button" onClick={onUseSimpleMode}>
                Hafif rotayla devam et
              </button>
            )}
          </div>
        }
      >
        <color attach="background" args={["#071a20"]} />
        <hemisphereLight args={["#f7efe4", "#1e1714", 1.45]} />
        <directionalLight
          castShadow
          color="#fff1d6"
          intensity={2.15}
          position={[12, 18, 10]}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={180}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={60}
          shadow-camera-bottom={-60}
          shadow-normalBias={0.02}
        />
        <directionalLight color="#eb3852" intensity={0.38} position={[-10, 5, -8]} />

        <Suspense key={model} fallback={<SceneLoader />}>
          <Bounds
            clip
            fit
            observe
            margin={1.28}
            maxDuration={reducedMotion ? 0 : 0.8}
          >
            <Center top cacheKey={model}>
              <RouteModel model={model} />
            </Center>
            <FitActiveModel revision={`${model}-${resetVersion}`} />
          </Bounds>
          <ContactShadows
            position={[0, -0.04, 0]}
            scale={110}
            opacity={0.3}
            blur={2.4}
            far={70}
            resolution={512}
            frames={1}
          />
        </Suspense>

        <OrbitControls
          makeDefault
          enableDamping={!reducedMotion}
          enablePan={false}
          dampingFactor={0.08}
          minDistance={0.6}
          maxDistance={900}
          minPolarAngle={Math.PI * 0.06}
          maxPolarAngle={Math.PI * 0.49}
        />

        <ProgressivePreload model={nextModel} />
      </Canvas>
    </>
  );
}
