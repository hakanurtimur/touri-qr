"use client";

import { useProgress } from "@react-three/drei";
import { useCallback, useEffect, useReducer, useState } from "react";
import { experienceReducer, initialExperienceState } from "./experience-machine";
import { HADRIAN_STORIES } from "./hadrian-stories";
import type { StoryKey } from "./hadrian-stories";
import { HadrianScene } from "./HadrianScene";
import { IntroCard } from "./IntroCard";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { StorySheet } from "./StorySheet";

export default function HadrianExperience() {
  const [state, dispatch] = useReducer(experienceReducer, initialExperienceState);
  const [availableStories, setAvailableStories] = useState<StoryKey[]>([]);
  const [sceneVersion, setSceneVersion] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { progress } = useProgress();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const handleReady = useCallback((stories: StoryKey[]) => {
    setAvailableStories(stories);
    dispatch({ type: "MODEL_READY" });
  }, []);

  const activeStory = state.selectedKey ? HADRIAN_STORIES[state.selectedKey] : null;

  return (
    <main className="experience-shell">
      <header className="experience-header">
        <div>
          <p className="brand">TouriQR</p>
          <p className="location-label">Hadrian Kapısı · Kaleiçi</p>
        </div>
        <div className="header-actions">
          <span>{state.visitedKeys.length}/5</span>
          <button
            type="button"
            className="text-action"
            onClick={() => dispatch({ type: "RESET_VIEW" })}
          >
            Sıfırla
          </button>
        </div>
      </header>

      <SceneErrorBoundary
        key={sceneVersion}
        fallback={
          <section className="error-panel" role="alert">
            <p className="eyebrow">3D sahne açılamadı</p>
            <h1>Modeli yeniden deneyelim.</h1>
            <button
              type="button"
              className="primary-action"
              onClick={() => setSceneVersion((value) => value + 1)}
            >
              Tekrar dene
            </button>
          </section>
        }
      >
        <HadrianScene
          selectedKey={state.selectedKey}
          visitedKeys={state.visitedKeys}
          showHotspots={state.phase === "explore"}
          resetVersion={state.resetVersion}
          reducedMotion={reducedMotion}
          onSelect={(key) => dispatch({ type: "SELECT_STORY", key })}
          onDeselect={() => dispatch({ type: "CLOSE_STORY" })}
          onReady={handleReady}
        />
      </SceneErrorBoundary>

      {state.phase === "loading" && (
        <div className="loading-panel" role="status" aria-live="polite">
          <p className="eyebrow">Hadrian Kapısı hazırlanıyor</p>
          <strong>{Math.round(progress)}%</strong>
          <div className="loading-track">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
      {state.phase === "intro" && (
        <IntroCard onStart={() => dispatch({ type: "START_EXPLORING" })} />
      )}
      {state.phase === "explore" && !activeStory && (
        <p className="explore-hint">
          {availableStories.length === 5
            ? "Bir noktaya dokun ve hikâyeyi aç."
            : `${availableStories.length} nokta hazır.`}
        </p>
      )}
      {activeStory && (
        <StorySheet
          story={activeStory}
          visitedCount={state.visitedKeys.length}
          onClose={() => dispatch({ type: "CLOSE_STORY" })}
          onReset={() => dispatch({ type: "RESET_VIEW" })}
        />
      )}
    </main>
  );
}
