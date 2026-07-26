"use client";

import { useEffect } from "react";

const DESKTOP_QUERY = "(min-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getProgress(top: number, viewportHeight: number) {
  const height = Math.max(viewportHeight, 1);

  return Math.min(1, Math.max(0, (height - top) / height));
}

export default function LandingContentMotionClient() {
  useEffect(() => {
    const landingRoot = document.querySelector<HTMLElement>("[data-landing-root]");

    if (!landingRoot) {
      return;
    }

    const sections = Array.from(
      landingRoot.querySelectorAll<HTMLElement>("[data-content-section]"),
    );
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const setFinalState = () => {
      sections.forEach((section) => {
        section.style.setProperty("--content-progress", "1");
      });
    };
    const clearProgress = () => {
      sections.forEach((section) => {
        section.style.removeProperty("--content-progress");
      });
    };

    const setupMode = () => {
      if (!desktop.matches || reducedMotion.matches) {
        setFinalState();

        return clearProgress;
      }

      let frameId: number | null = null;
      const update = () => {
        frameId = null;

        sections.forEach((section) => {
          const progress = getProgress(
            section.getBoundingClientRect().top,
            window.innerHeight,
          );

          section.style.setProperty("--content-progress", progress.toFixed(4));
        });
      };
      const scheduleUpdate = () => {
        if (frameId === null) {
          frameId = window.requestAnimationFrame(update);
        }
      };

      scheduleUpdate();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);

      return () => {
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", scheduleUpdate);

        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }

        clearProgress();
      };
    };

    let teardownMode: (() => void) | undefined;
    const refreshMode = () => {
      teardownMode?.();
      teardownMode = setupMode();
    };

    desktop.addEventListener("change", refreshMode);
    reducedMotion.addEventListener("change", refreshMode);
    refreshMode();

    return () => {
      desktop.removeEventListener("change", refreshMode);
      reducedMotion.removeEventListener("change", refreshMode);
      teardownMode?.();
      clearProgress();
    };
  }, []);

  return null;
}
