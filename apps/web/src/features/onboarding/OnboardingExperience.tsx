"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import {
  canContinue,
  initialOnboardingState,
  onboardingReducer,
} from "./onboarding-machine";
import type { GeneratedKaleiciPlan } from "./onboarding-types";
import { OnboardingView } from "./OnboardingView";
import { generateKaleiciPlan } from "./route-planner";

export function OnboardingExperience() {
  const [state, dispatch] = useReducer(
    onboardingReducer,
    initialOnboardingState,
  );
  const [plan, setPlan] = useState<GeneratedKaleiciPlan | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const generationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const heading = document.querySelector<HTMLElement>(
      "[data-onboarding-title]",
    );
    heading?.focus({ preventScroll: true });
  }, [state.phase, state.screen]);

  useEffect(
    () => () => {
      if (generationTimer.current) {
        clearTimeout(generationTimer.current);
      }
    },
    [],
  );

  const handleGenerate = useCallback(() => {
    dispatch({ type: "START_GENERATING" });

    if (!canContinue(5, state.answers)) {
      return;
    }

    setPlan(generateKaleiciPlan(state.answers));

    if (generationTimer.current) {
      clearTimeout(generationTimer.current);
    }

    generationTimer.current = setTimeout(
      () => dispatch({ type: "SHOW_RESULT" }),
      reducedMotion ? 150 : 1200,
    );
  }, [reducedMotion, state.answers]);

  return (
    <OnboardingView
      state={state}
      plan={plan}
      onAction={dispatch}
      onGenerate={handleGenerate}
    />
  );
}
