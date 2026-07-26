"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type LandingMotionRefs = {
  boundaryRef: RefObject<HTMLDivElement | null>;
};

const ENTRANCE_EASE = "expo.out";

export function useHeroScroll({ boundaryRef }: LandingMotionRefs) {
  useGSAP(
    () => {
      const boundary = boundaryRef.current;
      const hero = boundary?.closest<HTMLElement>("[data-hero-stage]");

      if (!boundary || !hero) {
        return;
      }

      const header = document.querySelector<HTMLElement>(
        "[data-landing-header]",
      );
      const scrollProgress = document.querySelector<HTMLElement>(
        "[data-scroll-progress]",
      );
      const platformNetwork = document.querySelector<HTMLElement>(
        "[data-platform-network]",
      );
      const platformRouteLine =
        platformNetwork?.querySelector<SVGPathElement>(
          "[data-platform-route-line]",
        );
      const platformOutline = platformNetwork?.querySelector<SVGPathElement>(
        "[data-platform-outline]",
      );
      const platformNodes = Array.from(
        platformNetwork?.querySelectorAll<HTMLElement>(
          "[data-platform-node]",
        ) ?? [],
      );
      const destinationFigures = Array.from(
        document.querySelectorAll<HTMLElement>("[data-destination-proof]"),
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
      const routeRows = Array.from(
        routeField?.querySelectorAll<HTMLElement>("[data-route-row]") ?? [],
      );
      const atlasPath = document.querySelector<HTMLElement>("[data-atlas-path]");
      const atlasStops = Array.from(
        atlasPath?.querySelectorAll<HTMLElement>("[data-atlas-stop]") ?? [],
      );
      const qrSignal = document.querySelector<HTMLElement>("[data-qr-signal]");
      const flowSteps = Array.from(
        document.querySelectorAll<HTMLElement>("[data-flow-step]"),
      );
      const motionSections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-motion-section]"),
      ).filter((section) => section !== hero);
      const media = gsap.matchMedia();

      const getEntranceTargets = (section: HTMLElement) => {
        const sectionName = section.dataset.motionSection;

        if (sectionName === "platform") {
          const map = section.querySelector<HTMLElement>("[data-platform-map]");

          return [map?.previousElementSibling, map].filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          );
        }

        if (sectionName === "routes") {
          // Route rows get their own staggered reveal.
          return Array.from(section.children)
            .filter(
              (target): target is HTMLElement => target instanceof HTMLElement,
            )
            .slice(0, 1);
        }

        if (sectionName === "atlas") {
          // Atlas stops get their own staggered reveal along the drawn line.
          return Array.from(section.children)
            .filter(
              (target): target is HTMLElement => target instanceof HTMLElement,
            )
            .slice(0, 1);
        }

        if (sectionName === "flow") {
          const label = section.querySelector<HTMLElement>("h2")
            ?.parentElement;

          return [
            section.querySelector<HTMLElement>("[data-qr-signal]"),
            label,
          ].filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          );
        }

        if (sectionName === "operator") {
          const heading = section.children[0];
          const cells = Array.from(
            section.querySelectorAll<HTMLElement>("dl > div"),
          );

          return [heading, ...cells].filter(
            (target): target is HTMLElement => target instanceof HTMLElement,
          );
        }

        if (sectionName === "closing") {
          return [
            section.querySelector<HTMLElement>("[data-route-path-end]"),
            section.querySelector<HTMLElement>("p"),
            section.querySelector<HTMLElement>("h2"),
            section.querySelector<HTMLElement>("a"),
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

      const createScrollProgress = () => {
        if (!scrollProgress) {
          return;
        }

        gsap.set(scrollProgress, { scaleX: 0 });

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            gsap.set(scrollProgress, { scaleX: self.progress });
          },
        });
      };

      const createHeaderStates = () => {
        if (!header) {
          return;
        }

        ScrollTrigger.create({
          start: 32,
          end: "max",
          onToggle: (self) => {
            header.setAttribute(
              "data-header-state",
              self.isActive ? "scrolled" : "hero",
            );
          },
        });

        const darkSections = motionSections.filter((section) => {
          const name = section.dataset.motionSection;

          return (
            name === "platform" ||
            name === "flow" ||
            name === "atlas" ||
            name === "closing"
          );
        });

        let activeDarkSections = 0;

        darkSections.forEach((section) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top 72px",
            end: "bottom 72px",
            onToggle: (self) => {
              activeDarkSections += self.isActive ? 1 : -1;
              header.setAttribute(
                "data-header-theme",
                activeDarkSections > 0 ? "dark" : "light",
              );
            },
          });
        });
      };

      const createRouteTimeline = () => {
        if (!routeField || !routeMaster || routeBranches.length === 0) {
          return;
        }

        routePaths.forEach((path) => {
          const pathLength = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          });
        });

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

      const createPlatformNetworkTimeline = () => {
        if (!platformNetwork || !platformRouteLine || platformNodes.length === 0) {
          return;
        }

        const routeLength = platformRouteLine.getTotalLength();

        gsap.set(platformRouteLine, {
          strokeDasharray: routeLength,
          strokeDashoffset: routeLength,
        });
        if (platformOutline) {
          const outlineLength = platformOutline.getTotalLength();

          gsap.set(platformOutline, {
            strokeDasharray: outlineLength,
            strokeDashoffset: outlineLength,
          });
        }
        gsap.set(platformNodes, {
          autoAlpha: 0,
          y: 12,
        });

        const platformTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: platformNetwork,
            start: "top 82%",
            end: "center 42%",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        if (platformOutline) {
          platformTimeline.to(
            platformOutline,
            { strokeDashoffset: 0, duration: 0.6 },
            0,
          );
        }

        platformTimeline
          .to(platformRouteLine, { strokeDashoffset: 0, duration: 1 }, 0)
          .to(
            platformNodes,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.26,
              stagger: 0.16,
            },
            0.08,
          );

        ScrollTrigger.create({
          trigger: platformNetwork,
          start: "top 60%",
          once: true,
          onEnter: () => {
            platformNetwork.setAttribute("data-network-active", "");
          },
        });
      };

      const createStaggerReveal = (
        targets: HTMLElement[],
        trigger: HTMLElement,
        vars?: gsap.TweenVars,
      ) => {
        if (targets.length === 0) {
          return;
        }

        const reveal = gsap.fromTo(
          targets,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: ENTRANCE_EASE,
            clearProps: "opacity,transform",
            immediateRender: false,
            paused: true,
            ...vars,
          },
        );

        ScrollTrigger.create({
          trigger,
          start: "top 84%",
          once: true,
          onEnter: () => reveal.play(0),
        });
      };

      const createDestinationReveal = () => {
        if (destinationFigures.length === 0) {
          return;
        }

        const strip = destinationFigures[0].parentElement;

        if (!strip) {
          return;
        }

        const reveal = gsap.fromTo(
          destinationFigures,
          { opacity: 0, y: 26, clipPath: "inset(0 26% 0 0)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.7,
            stagger: 0.09,
            ease: ENTRANCE_EASE,
            clearProps: "opacity,transform,clipPath",
            immediateRender: false,
            paused: true,
          },
        );

        ScrollTrigger.create({
          trigger: strip,
          start: "top 86%",
          once: true,
          onEnter: () => reveal.play(0),
        });
      };

      const createAtlasChoreography = () => {
        if (!atlasPath || atlasStops.length === 0) {
          return;
        }

        gsap.set(atlasPath, { "--atlas-line": 0 });

        const lineTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: atlasPath,
            start: "top 80%",
            end: "bottom 52%",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        lineTimeline.to(atlasPath, { "--atlas-line": 1, duration: 1 }, 0);

        createStaggerReveal(atlasStops, atlasPath, { stagger: 0.12 });
      };

      const createFlowChoreography = () => {
        if (flowSteps.length === 0) {
          return;
        }

        createStaggerReveal(flowSteps, flowSteps[0], { stagger: 0.12 });

        if (qrSignal) {
          const modules = Array.from(qrSignal.children).filter(
            (module): module is HTMLElement => module instanceof HTMLElement,
          );

          const assembly = gsap.fromTo(
            modules,
            { opacity: 0, scale: 0.55 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              stagger: 0.06,
              ease: "back.out(2)",
              clearProps: "opacity,transform",
              immediateRender: false,
              paused: true,
              onComplete: () => {
                qrSignal.setAttribute("data-qr-scan", "");
              },
            },
          );

          ScrollTrigger.create({
            trigger: qrSignal,
            start: "top 74%",
            once: true,
            onEnter: () => assembly.play(0),
          });
        }
      };

      const createRouteChipCascades = () => {
        routeRows.forEach((row) => {
          const chips = Array.from(
            row.querySelectorAll<HTMLElement>("[data-route-stop]"),
          );

          if (chips.length === 0) {
            return;
          }

          const cascade = gsap.fromTo(
            chips,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.42,
              stagger: 0.055,
              ease: ENTRANCE_EASE,
              clearProps: "opacity,transform",
              immediateRender: false,
              paused: true,
            },
          );

          ScrollTrigger.create({
            trigger: row,
            start: "top 84%",
            once: true,
            onEnter: () => cascade.play(0),
          });
        });
      };

      const createClosingLineDraw = () => {
        const closingLine = document.querySelector<HTMLElement>(
          "[data-route-path-end]",
        );
        const closingSection = closingLine?.closest<HTMLElement>(
          "[data-motion-section]",
        );

        if (!closingLine || !closingSection) {
          return;
        }

        gsap.set(closingLine, { "--closing-line": 0 });

        const closingTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: closingSection,
            start: "top 88%",
            end: "center 46%",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        closingTimeline.to(closingLine, { "--closing-line": 1, duration: 1 }, 0);
      };

      const createSectionEntrances = () => {
        motionSections.forEach((section) => {
          const targets = getEntranceTargets(section);

          if (targets.length === 0) {
            return;
          }

          const entrance = gsap.fromTo(
            targets,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.07,
              ease: ENTRANCE_EASE,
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
        });
      };

      const clearChoreographyProps = () => {
        if (platformRouteLine) {
          gsap.set(platformRouteLine, {
            clearProps: "strokeDasharray,strokeDashoffset",
          });
        }
        gsap.set(platformNodes, {
          clearProps: "opacity,visibility,transform",
        });
        gsap.set(routePaths, {
          clearProps: "strokeDasharray,strokeDashoffset",
        });
        gsap.set(entranceTargets, {
          clearProps: "opacity,visibility,transform",
        });
        if (routeRows.length > 0) {
          gsap.set(routeRows, { clearProps: "opacity,visibility,transform" });
        }
        if (destinationFigures.length > 0) {
          gsap.set(destinationFigures, {
            clearProps: "opacity,visibility,transform,clipPath",
          });
        }
        if (atlasStops.length > 0) {
          gsap.set(atlasStops, { clearProps: "opacity,visibility,transform" });
        }
        if (flowSteps.length > 0) {
          gsap.set(flowSteps, { clearProps: "opacity,visibility,transform" });
        }
        if (platformOutline) {
          gsap.set(platformOutline, {
            clearProps: "strokeDasharray,strokeDashoffset",
          });
        }
        atlasPath?.style.removeProperty("--atlas-line");
        document
          .querySelector<HTMLElement>("[data-route-path-end]")
          ?.style.removeProperty("--closing-line");
      };

      createHeaderStates();
      createScrollProgress();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        createPlatformNetworkTimeline();
        createDestinationReveal();
        createRouteTimeline();
        createStaggerReveal(routeRows, routeField ?? document.body, {
          stagger: 0.12,
        });
        createRouteChipCascades();
        createAtlasChoreography();
        createFlowChoreography();
        createClosingLineDraw();
        createSectionEntrances();

        return () => {
          clearChoreographyProps();
        };
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        if (platformRouteLine) {
          gsap.set(platformRouteLine, {
            strokeDasharray: "none",
            strokeDashoffset: 0,
          });
        }
        gsap.set(platformNodes, {
          clearProps: "opacity,visibility,transform",
        });
        gsap.set(routePaths, { strokeDashoffset: 0 });
        gsap.set(entranceTargets, {
          clearProps: "opacity,visibility,transform",
        });
        qrSignal?.setAttribute("data-qr-scan", "");
        platformNetwork?.setAttribute("data-network-active", "");
      });

      return () => {
        media.revert();
        clearChoreographyProps();
        header?.setAttribute("data-header-state", "hero");
        header?.removeAttribute("data-header-theme");
        if (scrollProgress) {
          gsap.set(scrollProgress, { clearProps: "transform" });
        }
        platformNetwork?.removeAttribute("data-network-active");
        qrSignal?.removeAttribute("data-qr-scan");
      };
    },
    { scope: boundaryRef },
  );
}
