"use client";

import { useEffect } from "react";
import { animate, stagger } from "motion";
import { calculateHeroProgress } from "./hero-scroll-progress";

const DESKTOP_QUERY = "(min-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function HeroMotionClient() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(
      "[data-city-showcase-hero]",
    );

    if (!hero) {
      return;
    }

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const setupMode = () => {
      if (!desktop.matches || reducedMotion.matches) {
        hero.style.setProperty("--hero-progress", "1");

        return () => {
          hero.style.removeProperty("--hero-progress");
        };
      }

      let frameId: number | null = null;
      let previousValue = "";
      const entranceTargets = Array.from(
        hero.querySelectorAll<HTMLElement>("[data-hero-enter]"),
      );
      const entrance =
        entranceTargets.length > 0
          ? animate(
              entranceTargets,
              { opacity: [0.78, 1] },
              {
                duration: 0.82,
                delay: stagger(0.07),
                ease: [0.16, 1, 0.3, 1],
              },
            )
          : null;

      const update = () => {
        frameId = null;

        const rect = hero.getBoundingClientRect();
        const progress = calculateHeroProgress({
          top: rect.top,
          height: rect.height,
          viewportHeight: window.innerHeight,
        });
        const nextValue = progress.toFixed(4);

        if (nextValue !== previousValue) {
          previousValue = nextValue;
          hero.style.setProperty("--hero-progress", nextValue);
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

        entrance?.stop();
        hero.style.removeProperty("--hero-progress");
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
      hero.style.removeProperty("--hero-progress");
    };
  }, []);

  return null;
}
