// @vitest-environment happy-dom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, useLayoutEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type AnimationVars = Record<string, unknown>;
type TimelineConfig = {
  onUpdate?: () => void;
  scrollTrigger?: {
    trigger?: Element;
    pin?: boolean;
    scrub?: number;
  };
};

type FakeTimeline = {
  config: TimelineConfig;
  fromTo: ReturnType<typeof vi.fn>;
  progress: ReturnType<typeof vi.fn>;
  progressValue: number;
  to: ReturnType<typeof vi.fn>;
  toCalls: Array<{ target: unknown; vars: AnimationVars }>;
};

const motionFakes = vi.hoisted(() => {
  const timelines: FakeTimeline[] = [];
  const mediaInstances: Array<{
    add: ReturnType<typeof vi.fn>;
    revert: ReturnType<typeof vi.fn>;
  }> = [];
  const state = {
    height: 900,
    reduced: false,
    width: 1440,
  };

  const nodes = (target: unknown) => {
    if (Array.isArray(target)) {
      return target.filter((item): item is Element => item instanceof Element);
    }

    return target instanceof Element ? [target] : [];
  };

  const applySet = (target: unknown, vars: AnimationVars) => {
    for (const node of nodes(target)) {
      const style = (node as HTMLElement | SVGElement).style;
      const clearProps =
        typeof vars.clearProps === "string" ? vars.clearProps.split(",") : [];

      for (const property of clearProps) {
        const cssProperty = property
          .trim()
          .replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`);

        style.removeProperty(cssProperty);
      }

      if (vars.strokeDasharray !== undefined) {
        style.strokeDasharray = String(vars.strokeDasharray);
      }

      if (vars.strokeDashoffset !== undefined) {
        style.strokeDashoffset = String(vars.strokeDashoffset);
      }
    }
  };

  const matches = (query: string) => {
    if (
      query.includes("prefers-reduced-motion: reduce") &&
      !query.includes("no-preference") &&
      !state.reduced
    ) {
      return false;
    }

    if (
      query.includes("prefers-reduced-motion: no-preference") &&
      state.reduced
    ) {
      return false;
    }

    const minWidth = query.match(/min-width:\s*(\d+)px/);
    const maxWidth = query.match(/max-width:\s*(\d+)px/);
    const minHeight = query.match(/min-height:\s*(\d+)px/);
    const maxHeight = query.match(/max-height:\s*(\d+)px/);

    return (
      (!minWidth || state.width >= Number(minWidth[1])) &&
      (!maxWidth || state.width <= Number(maxWidth[1])) &&
      (!minHeight || state.height >= Number(minHeight[1])) &&
      (!maxHeight || state.height <= Number(maxHeight[1]))
    );
  };

  const matchMedia = vi.fn(() => {
    const cleanups: Array<() => void> = [];
    const media = {
      add: vi.fn(
        (query: string, callback: () => void | (() => void)) => {
          if (!matches(query)) {
            return;
          }

          const cleanup = callback();

          if (typeof cleanup === "function") {
            cleanups.push(cleanup);
          }
        },
      ),
      revert: vi.fn(() => {
        for (const cleanup of cleanups.reverse()) {
          cleanup();
        }
      }),
    };

    mediaInstances.push(media);
    return media;
  });

  const timeline = vi.fn((config: TimelineConfig = {}) => {
    const fake: FakeTimeline = {
      config,
      fromTo: vi.fn(),
      progress: vi.fn(),
      progressValue: 0,
      to: vi.fn(),
      toCalls: [] as Array<{ target: unknown; vars: AnimationVars }>,
    };

    fake.progress.mockImplementation(() => fake.progressValue);
    fake.fromTo.mockImplementation(() => fake);
    fake.to.mockImplementation((target: unknown, vars: AnimationVars) => {
      fake.toCalls.push({ target, vars });
      return fake;
    });
    timelines.push(fake);
    return fake;
  });

  const gsap = {
    fromTo: vi.fn(() => ({
      play: vi.fn(),
    })),
    matchMedia,
    registerPlugin: vi.fn(),
    set: vi.fn((target: unknown, vars: AnimationVars) => {
      applySet(target, vars);
    }),
    timeline,
  };

  const scrollTrigger = {
    create: vi.fn((config: { trigger?: Element }) => {
      void config;

      return {
        kill: vi.fn(),
      };
    }),
  };

  return {
    gsap,
    mediaInstances,
    scrollTrigger,
    state,
    timelines,
  };
});

vi.mock("@gsap/react", () => ({
  useGSAP: (
    callback: () => void | (() => void),
    config?: { dependencies?: unknown[] },
  ) => {
    // The mock intentionally mirrors useGSAP's caller-provided dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useLayoutEffect(callback, config?.dependencies ?? []);
  },
}));

vi.mock("gsap", () => ({
  gsap: motionFakes.gsap,
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: motionFakes.scrollTrigger,
}));

import { useHeroScroll } from "./useHeroScroll";

const landingStyles = readFileSync(
  resolve(process.cwd(), "src/features/landing/landing-shell.module.css"),
  "utf8",
);

function HookHarness() {
  const boundaryRef = useRef<HTMLDivElement>(null);

  useHeroScroll({ boundaryRef });

  return <div data-hook-boundary ref={boundaryRef} />;
}

function installLandingDom(pathLengths = [620, 161, 162, 163]) {
  document.body.innerHTML = `
    <header data-landing-header data-header-state="hero"></header>
    <main>
      <section data-hero-stage data-motion-section="hero">
        <div data-hero-copy></div>
        <div data-hero-pilot-signal></div>
        <div data-hero-visual></div>
        <div id="hook-root"></div>
      </section>
      <section data-motion-section="routes">
        <div data-section-heading></div>
        <div data-route-path>
          <svg>
            <path data-route-path-master></path>
            <path data-route-path-branch></path>
            <path data-route-path-branch></path>
            <path data-route-path-branch></path>
          </svg>
        </div>
      </section>
    </main>
  `;

  const paths = Array.from(
    document.querySelectorAll<SVGPathElement>(
      "[data-route-path-master], [data-route-path-branch]",
    ),
  );

  paths.forEach((path, index) => {
    Object.defineProperty(path, "getTotalLength", {
      configurable: true,
      value: vi.fn(() => pathLengths[index]),
    });
  });

  return {
    copy: document.querySelector<HTMLElement>("[data-hero-copy]"),
    mountNode: document.querySelector<HTMLElement>("#hook-root"),
    paths,
    pilot: document.querySelector<HTMLElement>("[data-hero-pilot-signal]"),
  };
}

async function mountHook() {
  const dom = installLandingDom();
  let root: Root | undefined;

  expect(dom.mountNode).not.toBeNull();

  await act(async () => {
    root = createRoot(dom.mountNode as HTMLElement);
    root.render(<HookHarness />);
  });

  return {
    ...dom,
    unmount: async () => {
      await act(async () => root?.unmount());
    },
  };
}

describe("landing motion integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    motionFakes.timelines.length = 0;
    motionFakes.mediaInstances.length = 0;
    motionFakes.state.width = 1440;
    motionFakes.state.height = 900;
    motionFakes.state.reduced = false;
    (
      globalThis as typeof globalThis & {
        IS_REACT_ACT_ENVIRONMENT: boolean;
      }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("leaves hero progress to the native controller while preserving the route timeline", async () => {
    const harness = await mountHook();
    const motionTimelines = motionFakes.timelines.filter(
      (timeline) => timeline.config.scrollTrigger,
    );
    const routeTimeline = motionTimelines.find(
      (timeline) =>
        timeline.config.scrollTrigger?.trigger?.hasAttribute("data-route-path"),
    );

    expect(motionTimelines).toHaveLength(1);
    expect(
      motionTimelines.some(
        (timeline) =>
          timeline.config.scrollTrigger?.trigger?.matches("[data-hero-stage]") &&
          (timeline.config.scrollTrigger?.pin ||
            timeline.config.scrollTrigger?.scrub !== undefined),
      ),
    ).toBe(false);
    expect(
      motionFakes.scrollTrigger.create.mock.calls.some(
        ([config]) =>
          (config as { trigger?: Element }).trigger?.matches(
            "[data-hero-stage]",
          ),
      ),
    ).toBe(false);
    expect(routeTimeline?.config.scrollTrigger).toMatchObject({
      pin: false,
      scrub: 0.9,
    });
    expect(harness.paths.map((path) => path.style.strokeDasharray)).toEqual([
      "620",
      "161",
      "162",
      "163",
    ]);
    expect(harness.paths.map((path) => path.style.strokeDashoffset)).toEqual([
      "620",
      "161",
      "162",
      "163",
    ]);

    await harness.unmount();

    expect(motionFakes.mediaInstances[0]?.revert).toHaveBeenCalledOnce();
    expect(
      harness.paths.every(
        (path) =>
          path.style.strokeDasharray === "" &&
          path.style.strokeDashoffset === "",
      ),
    ).toBe(true);
  });

  it("uses the final static state without hero or route timelines in reduced motion", async () => {
    motionFakes.state.reduced = true;
    const dom = installLandingDom();

    let root: Root | undefined;

    await act(async () => {
      root = createRoot(dom.mountNode as HTMLElement);
      root.render(<HookHarness />);
    });

    expect(motionFakes.timelines).toHaveLength(0);
    expect(dom.paths.map((path) => path.style.strokeDashoffset)).toEqual([
      "0",
      "0",
      "0",
      "0",
    ]);
    await act(async () => root?.unmount());

    expect(motionFakes.mediaInstances[0]?.revert).toHaveBeenCalledOnce();
    expect(
      dom.paths.every(
        (path) =>
          path.style.strokeDasharray === "" &&
          path.style.strokeDashoffset === "",
      ),
    ).toBe(true);
  });

  it("does not hide semantic section content in CSS before JavaScript starts", () => {
    expect(landingStyles).not.toMatch(
      /\[data-motion-section[^\]]*\][^{]*\{[^}]*opacity:\s*0/,
    );
  });
});
