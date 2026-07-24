"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { clampHeroProgress } from "./hero-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroScrollRefs = {
  boundaryRef: RefObject<HTMLDivElement | null>;
  invalidateRef: RefObject<() => void>;
  progressRef: RefObject<number>;
};

export function useHeroScroll({
  boundaryRef,
  invalidateRef,
  progressRef,
}: HeroScrollRefs) {
  useGSAP(
    () => {
      const boundary = boundaryRef.current;
      const hero = boundary?.closest<HTMLElement>("[data-hero-stage]");

      if (!boundary || !hero) {
        return;
      }

      const copy = hero.querySelector<HTMLElement>("[data-hero-copy]");
      const pilotSignal = hero.querySelector<HTMLElement>(
        "[data-hero-pilot-signal]",
      );
      const header = document.querySelector<HTMLElement>(
        "[data-landing-header]",
      );
      const media = gsap.matchMedia();

      const writeProgress = (progress: number) => {
        progressRef.current = clampHeroProgress(progress);
        invalidateRef.current();
      };

      const updateHeader = (progress: number) => {
        header?.setAttribute(
          "data-header-state",
          progress >= 0.82 ? "compact" : "hero",
        );
      };

      const createScrollTimeline = ({
        pin,
        end,
      }: {
        pin: boolean;
        end: string;
      }) => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => {
            const progress = clampHeroProgress(timeline.progress());
            writeProgress(progress);
            updateHeader(progress);
          },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end,
            pin,
            scrub: 0.9,
            anticipatePin: pin ? 1 : 0,
            invalidateOnRefresh: true,
          },
        });

        if (copy) {
          timeline.to(
            copy,
            {
              opacity: 0.2,
              yPercent: -8,
              duration: 0.42,
            },
            0.48,
          );
        }

        if (pilotSignal) {
          timeline.fromTo(
            pilotSignal,
            {
              opacity: 0.48,
              y: 14,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.34,
            },
            0.56,
          );
        }

        if (header) {
          timeline.to(
            header,
            {
              opacity: 0.98,
              y: -6,
              duration: 0.22,
            },
            0.78,
          );
        }

        return timeline;
      };

      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          writeProgress(0);
          updateHeader(0);
          createScrollTimeline({ pin: true, end: "+=120%" });
        },
      );

      media.add(
        "(max-width: 760px) and (prefers-reduced-motion: no-preference)",
        () => {
          writeProgress(0);
          updateHeader(0);
          createScrollTimeline({ pin: false, end: "bottom top" });
        },
      );

      media.add("(prefers-reduced-motion: reduce)", () => {
        writeProgress(1);
        updateHeader(1);
        gsap.set([copy, pilotSignal, header].filter(Boolean), {
          clearProps: "opacity,transform",
        });
      });

      return () => {
        media.revert();
        writeProgress(0);
        header?.setAttribute("data-header-state", "hero");
      };
    },
    { scope: boundaryRef, dependencies: [invalidateRef, progressRef] },
  );
}
