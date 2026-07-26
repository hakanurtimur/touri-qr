"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import dynamic from "next/dynamic";
import { SceneErrorBoundary } from "@/features/hadrian/SceneErrorBoundary";
import {
  initialRecommendationState,
  recommendationReducer,
} from "../recommendations/recommendation-state";
import { getStaticRecommendation } from "../recommendations/static-recommendations";
import type { RouteExperienceContent } from "./route-content";
import type {
  ExperienceMode,
  RouteExperienceContext,
} from "./route-experience-query";
import { RouteExperienceView } from "./RouteExperienceView";
import { SimpleRouteScene } from "./SimpleRouteScene";
import {
  initialRouteState,
  routeExperienceReducer,
} from "./route-machine";
import styles from "./route-experience.module.css";

const RouteScene = dynamic(
  () => import("./RouteScene").then((module) => module.RouteScene),
  {
    ssr: false,
    loading: () => (
      <div className={styles.sceneUnavailable} role="status">
        3B görünüm hazırlanıyor…
      </div>
    ),
  },
);

export interface RouteExperienceProps {
  route: RouteExperienceContent;
  mode: ExperienceMode;
  context: RouteExperienceContext;
}

export default function RouteExperience({
  route,
  mode,
  context,
}: RouteExperienceProps) {
  const [state, dispatch] = useReducer(routeExperienceReducer, initialRouteState);
  const [recommendationState, recommendationDispatch] = useReducer(
    recommendationReducer,
    initialRecommendationState,
  );
  const [guideOpen, setGuideOpen] = useState(false);
  const [sceneVersion, setSceneVersion] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeMode, setActiveMode] = useState(mode);
  const activeStop = route.stops[state.activeIndex] ?? route.stops[0];
  const nextStop = route.stops[state.activeIndex + 1];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const advanceRoute = useCallback(() => {
    dispatch({
      type: "NEXT",
      stopCount: route.stops.length,
    });
  }, [route.stops.length]);

  const handleNext = useCallback(() => {
    setGuideOpen(false);

    const recommendation = getStaticRecommendation({
      routeId: route.id,
      stopId: activeStop.id,
      foodInterest: context.foodInterest,
      budget: context.budget,
      returnToHotel: context.returnToHotel,
      handledIds: recommendationState.handledIds,
    });

    if (recommendation) {
      recommendationDispatch({ type: "SHOW", recommendation });
      return;
    }

    advanceRoute();
  }, [
    activeStop.id,
    advanceRoute,
    recommendationState.handledIds,
    context.budget,
    context.foodInterest,
    context.returnToHotel,
    route.id,
  ]);

  const handlePrevious = useCallback(() => {
    setGuideOpen(false);
    dispatch({ type: "PREVIOUS" });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (state.phase !== "explore") {
        return;
      }

      if (event.key === "ArrowRight") {
        handleNext();
      }

      if (event.key === "ArrowLeft") {
        handlePrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrevious, state.phase]);

  return (
    <RouteExperienceView
      route={route}
      mode={activeMode}
      state={state}
      guideOpen={guideOpen}
      recommendation={recommendationState.pending}
      acceptedRecommendations={recommendationState.accepted}
      scene={activeMode === "simple" ? (
        <SimpleRouteScene
          activeIndex={state.activeIndex}
          stop={activeStop}
          stopCount={route.stops.length}
        />
      ) : (
        <SceneErrorBoundary
          key={`${activeStop.model}-${sceneVersion}`}
          fallback={
            <div className={styles.sceneError} role="alert">
              <p>3B model açılamadı</p>
              <strong>{activeStop.name}</strong>
              <button
                type="button"
                onClick={() => setSceneVersion((version) => version + 1)}
              >
                Tekrar dene
              </button>
              <button type="button" onClick={() => setActiveMode("simple")}>
                Hafif rotayla devam et
              </button>
            </div>
          }
        >
          <RouteScene
            model={activeStop.model}
            nextModel={nextStop?.model}
            resetVersion={state.resetVersion}
            reducedMotion={reducedMotion}
            onUseSimpleMode={() => setActiveMode("simple")}
          />
        </SceneErrorBoundary>
      )}
      onStart={() => {
        setGuideOpen(false);
        dispatch({ type: "START" });
      }}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onSelect={(index) => {
        if (recommendationState.pending) {
          return;
        }

        setGuideOpen(false);
        dispatch({ type: "SELECT", index });
      }}
      onRestart={() => {
        setGuideOpen(false);
        recommendationDispatch({ type: "RESET" });
        dispatch({ type: "RESTART" });
      }}
      onResetView={() => dispatch({ type: "RESET_VIEW" })}
      onToggleGuide={() => setGuideOpen((open) => !open)}
      onAcceptRecommendation={() => {
        recommendationDispatch({ type: "ACCEPT" });
        advanceRoute();
      }}
      onSkipRecommendation={() => {
        recommendationDispatch({ type: "SKIP" });
        advanceRoute();
      }}
    />
  );
}
