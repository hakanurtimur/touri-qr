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
      const routeField = document.querySelector<HTMLElement>("[data-route-path]");
      const routeMaster = routeField?.querySelector<SVGPathElement>(
        "[data-route-path-master]",
      );
      const routeBranches = Array.from(
        routeField?.querySelectorAll<SVGPathElement>(
          "[data-route-path-branch]",
        ) ?? [],
      );
      const routePaths = [routeMaster, ...routeBranches].filter(
        (path): path is SVGPathElement => Boolean(path),
      );
      const motionSections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-motion-section]"),
      ).filter((section) => section !== hero);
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

      const getEntranceTargets = (section: HTMLElement) => {
        const sectionName = section.dataset.motionSection;

        if (sectionName === "platform") {
          const map = section.querySelector<HTMLElement>("[data-platform-map]");

          return [map?.previousElementSibling, map].filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          );
        }

        if (sectionName === "closing") {
          return [
            section.querySelector<HTMLElement>("[data-route-path-end]"),
            section.querySelector<HTMLElement>("h2"),
          ].filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          );
        }

        return Array.from(section.children)
          .filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          )
          .slice(0, 2);
      };

      const entranceTargets = motionSections.flatMap(getEntranceTargets);

      const createRouteTimeline = () => {
        if (!routeField || !routeMaster || routeBranches.length === 0) {
          return;
        }

        for (const path of routePaths) {
          const pathLength = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          });
        }

        const routeTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: routeField,
            start: "top 82%",
            end: "bottom 44%",
            pin: false,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        routeTimeline
          .to(routeMaster, { strokeDashoffset: 0, duration: 0.72 }, 0)
          .to(
            routeBranches,
            {
              strokeDashoffset: 0,
              duration: 0.36,
              stagger: 0.08,
            },
            0.18,
          );
      };

      const createSectionEntrances = () => {
        for (const section of motionSections) {
          const targets = getEntranceTargets(section);

          if (targets.length === 0) {
            continue;
          }

          const entrance = gsap.fromTo(
            targets,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.07,
              ease: "expo.out",
              clearProps: "opacity,transform",
              immediateRender: false,
              paused: true,
            },
          );

          ScrollTrigger.create({
            trigger: section,
            start: "top 86%",
            once: true,
            onEnter: () => entrance.play(0),
          });
        }
      };

      media.add(
        "(min-width: 821px) and (min-height: 521px) and (prefers-reduced-motion: no-preference)",
        () => {
          writeProgress(0);
          updateHeader(0);
          createScrollTimeline({ pin: true, end: "+=120%" });
        },
      );

      media.add(
        "(max-width: 820px) and (prefers-reduced-motion: no-preference)",
        () => {
          writeProgress(0);
          updateHeader(0);
          createScrollTimeline({ pin: false, end: "bottom top" });
        },
      );

      media.add(
        "(min-width: 821px) and (max-height: 520px) and (prefers-reduced-motion: no-preference)",
        () => {
          writeProgress(0);
          updateHeader(0);
          createScrollTimeline({ pin: false, end: "bottom top" });
        },
      );

      media.add("(prefers-reduced-motion: no-preference)", () => {
        createRouteTimeline();
        createSectionEntrances();

        return () => {
          gsap.set(routePaths, {
            clearProps: "strokeDasharray,strokeDashoffset",
          });
          gsap.set(entranceTargets, {
            clearProps: "opacity,visibility,transform",
          });
        };
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        writeProgress(1);
        updateHeader(0);
        gsap.set(routePaths, { strokeDashoffset: 0 });
        gsap.set(
          [copy, pilotSignal, header, ...entranceTargets].filter(Boolean),
          {
            clearProps: "opacity,visibility,transform",
          },
        );

        const reducedMotionHeader = ScrollTrigger.create({
          trigger: hero,
          start: "bottom top+=72",
          onEnter: () => updateHeader(1),
          onLeaveBack: () => updateHeader(0),
        });

        return () => reducedMotionHeader.kill();
      });

      return () => {
        media.revert();
        gsap.set(routePaths, {
          clearProps: "strokeDasharray,strokeDashoffset",
        });
        gsap.set(entranceTargets, {
          clearProps: "opacity,visibility,transform",
        });
        writeProgress(0);
        header?.setAttribute("data-header-state", "hero");
      };
    },
    { scope: boundaryRef, dependencies: [invalidateRef, progressRef] },
  );
}
