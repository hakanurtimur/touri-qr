"use client";

import { useEffect } from "react";
import { animate } from "motion";

const DESKTOP_QUERY = "(min-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function calculateShowcaseProgress(top: number, viewportHeight: number) {
  const safeViewportHeight = Math.max(viewportHeight, 1);

  return Math.min(
    1,
    Math.max(0, (safeViewportHeight - top) / safeViewportHeight),
  );
}

export default function AntalyaShowcaseMotionClient() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>(
      "[data-antalya-showcase]",
    );

    if (!section) {
      return;
    }

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const entranceTargets = Array.from(
      section.querySelectorAll<HTMLElement>("[data-showcase-enter]"),
    );
    let entranceGeneration = 0;
    const clearEntranceOpacity = () => {
      entranceTargets.forEach((target) => {
        target.style.removeProperty("opacity");
      });
    };

    const setupMode = () => {
      if (!desktop.matches || reducedMotion.matches) {
        entranceGeneration += 1;
        clearEntranceOpacity();
        section.style.setProperty("--showcase-entrance-opacity", "1");
        section.style.setProperty("--showcase-progress", "1");

        return () => {
          entranceGeneration += 1;
          clearEntranceOpacity();
          section.style.removeProperty("--showcase-entrance-opacity");
          section.style.removeProperty("--showcase-progress");
        };
      }

      const currentEntranceGeneration = ++entranceGeneration;
      clearEntranceOpacity();
      section.style.removeProperty("--showcase-entrance-opacity");
      let frameId: number | null = null;
      let previousValue = "";
      const entrance = animate(0.9, 1, {
        duration: 0.72,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (value) => {
          if (currentEntranceGeneration === entranceGeneration) {
            section.style.setProperty(
              "--showcase-entrance-opacity",
              value.toFixed(4),
            );
          }
        },
        onComplete: () => {
          if (currentEntranceGeneration === entranceGeneration) {
            section.style.removeProperty("--showcase-entrance-opacity");
          }
        },
      });

      const update = () => {
        frameId = null;

        const progress = calculateShowcaseProgress(
          section.getBoundingClientRect().top,
          window.innerHeight,
        );
        const nextValue = progress.toFixed(4);

        if (nextValue !== previousValue) {
          previousValue = nextValue;
          section.style.setProperty("--showcase-progress", nextValue);
        }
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

        entranceGeneration += 1;
        entrance.cancel();
        clearEntranceOpacity();
        section.style.removeProperty("--showcase-entrance-opacity");
        section.style.removeProperty("--showcase-progress");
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
      entranceGeneration += 1;
      clearEntranceOpacity();
      section.style.removeProperty("--showcase-entrance-opacity");
      section.style.removeProperty("--showcase-progress");
    };
  }, []);

  return null;
}
