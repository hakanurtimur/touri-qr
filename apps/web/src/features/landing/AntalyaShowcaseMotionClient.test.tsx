// @vitest-environment happy-dom

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AntalyaShowcaseMotionClient from "./AntalyaShowcaseMotionClient";

const DESKTOP_QUERY = "(min-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type MediaListener = (event: MediaQueryListEvent) => void;

function installShowcase(withEntranceTargets = false) {
  document.body.innerHTML = `
    <section data-antalya-showcase>
      ${
        withEntranceTargets
          ? '<article data-showcase-enter></article><div data-showcase-enter></div>'
          : ""
      }
    </section>
    <div id="showcase-motion-root"></div>
  `;

  return {
    section: document.querySelector<HTMLElement>("[data-antalya-showcase]")!,
    entranceTargets: Array.from(
      document.querySelectorAll<HTMLElement>("[data-showcase-enter]"),
    ),
    mountNode: document.querySelector<HTMLElement>("#showcase-motion-root")!,
  };
}

function createMediaQueries({
  desktop,
  reducedMotion,
}: {
  desktop: boolean;
  reducedMotion: boolean;
}) {
  const values = new Map([
    [DESKTOP_QUERY, desktop],
    [REDUCED_MOTION_QUERY, reducedMotion],
  ]);
  const listeners = new Map<string, Set<MediaListener>>();

  const matchMedia = vi.fn((query: string) => {
    if (!listeners.has(query)) {
      listeners.set(query, new Set());
    }

    return {
      get matches() {
        return values.get(query) ?? false;
      },
      media: query,
      onchange: null,
      addEventListener: vi.fn((_type: string, listener: MediaListener) => {
        listeners.get(query)?.add(listener);
      }),
      removeEventListener: vi.fn((_type: string, listener: MediaListener) => {
        listeners.get(query)?.delete(listener);
      }),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
  }) as unknown as typeof window.matchMedia;

  const set = (query: string, matches: boolean) => {
    values.set(query, matches);
    const event = { matches, media: query } as MediaQueryListEvent;

    listeners.get(query)?.forEach((listener) => listener(event));
  };

  return {
    matchMedia,
    setDesktop(matches: boolean) {
      set(DESKTOP_QUERY, matches);
    },
    setReducedMotion(matches: boolean) {
      set(REDUCED_MOTION_QUERY, matches);
    },
    listenerCount(query: string) {
      return listeners.get(query)?.size ?? 0;
    },
  };
}

function rect(top: number, height = 900): DOMRect {
  return {
    x: 0,
    y: top,
    top,
    right: 1440,
    bottom: top + height,
    left: 0,
    width: 1440,
    height,
    toJSON: () => ({}),
  } as DOMRect;
}

describe("AntalyaShowcaseMotionClient", () => {
  let root: Root | undefined;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & {
        IS_REACT_ACT_ENVIRONMENT: boolean;
      }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(async () => {
    await act(async () => root?.unmount());
    root = undefined;
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("renders the final static state for reduced motion", async () => {
    const { section, mountNode } = installShowcase();
    const media = createMediaQueries({ desktop: true, reducedMotion: true });

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));

    expect(section.style.getPropertyValue("--showcase-progress")).toBe("1");
  });

  it("clears partial entrance opacity when desktop switches to reduced motion", async () => {
    const { section, entranceTargets, mountNode } = installShowcase(true);
    const media = createMediaQueries({ desktop: true, reducedMotion: false });

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(23);

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));

    entranceTargets.forEach((target) => {
      target.style.opacity = "0.63";
    });

    await act(async () => media.setReducedMotion(true));

    expect(section.style.getPropertyValue("--showcase-progress")).toBe("1");
    expect(entranceTargets.map((target) => target.style.opacity)).toEqual([
      "",
      "",
    ]);
  });

  it("renders the final static state below desktop width", async () => {
    const { section, mountNode } = installShowcase();
    const media = createMediaQueries({ desktop: false, reducedMotion: false });

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));

    expect(section.style.getPropertyValue("--showcase-progress")).toBe("1");
  });

  it("switches from scroll progress to the final state when desktop becomes mobile", async () => {
    const { section, mountNode } = installShowcase();
    const media = createMediaQueries({ desktop: true, reducedMotion: false });

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(17);

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));
    await act(async () => media.setDesktop(false));

    expect(section.style.getPropertyValue("--showcase-progress")).toBe("1");
  });

  it("clamps desktop progress and throttles scroll work to one animation frame", async () => {
    const { section, mountNode } = installShowcase();
    const media = createMediaQueries({ desktop: true, reducedMotion: false });
    const frames: FrameRequestCallback[] = [];
    let sectionTop = 450;

    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 900,
    });
    section.getBoundingClientRect = vi.fn(() => rect(sectionTop));
    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));

    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("scroll"));
    expect(frames).toHaveLength(1);

    await act(async () => frames.shift()?.(0));
    expect(section.style.getPropertyValue("--showcase-progress")).toBe("0.5000");

    sectionTop = 1_200;
    window.dispatchEvent(new Event("scroll"));
    await act(async () => frames.shift()?.(16));
    expect(section.style.getPropertyValue("--showcase-progress")).toBe("0.0000");

    sectionTop = -200;
    window.dispatchEvent(new Event("scroll"));
    await act(async () => frames.shift()?.(32));
    expect(section.style.getPropertyValue("--showcase-progress")).toBe("1.0000");
  });

  it("removes section, viewport, and pending-frame effects on unmount", async () => {
    const { section, entranceTargets, mountNode } = installShowcase(true);
    const media = createMediaQueries({ desktop: true, reducedMotion: false });
    const cancelAnimationFrame = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => undefined);

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(29);

    root = createRoot(mountNode);
    await act(async () => root?.render(<AntalyaShowcaseMotionClient />));

    entranceTargets.forEach((target) => {
      target.style.opacity = "0.57";
    });

    expect(media.listenerCount(DESKTOP_QUERY)).toBe(1);
    expect(media.listenerCount(REDUCED_MOTION_QUERY)).toBe(1);

    await act(async () => root?.unmount());
    root = undefined;

    expect(media.listenerCount(DESKTOP_QUERY)).toBe(0);
    expect(media.listenerCount(REDUCED_MOTION_QUERY)).toBe(0);
    expect(cancelAnimationFrame).toHaveBeenCalledWith(29);
    expect(section.style.getPropertyValue("--showcase-progress")).toBe("");
    expect(entranceTargets.map((target) => target.style.opacity)).toEqual([
      "",
      "",
    ]);
  });

  it("maps one progress variable to the approved transforms and static CSS fallbacks", () => {
    const stylesheetPath = resolve(
      process.cwd(),
      "src/features/landing/antalya-showcase.module.css",
    );
    const stylesheetExists = existsSync(stylesheetPath);

    expect(stylesheetExists).toBe(true);

    const css = stylesheetExists ? readFileSync(stylesheetPath, "utf8") : "";

    expect(css).toMatch(
      /\.photo\s*\{[\s\S]*?scale\(calc\(1\.045\s*-\s*\(var\(--showcase-progress\)\s*\*\s*0\.045\)\)\)/,
    );
    expect(css).toMatch(
      /\.panel\s*\{[\s\S]*?translate3d\(\s*calc\(\(1\s*-\s*var\(--showcase-progress\)\)\s*\*\s*-28px\)/,
    );
    expect(css).toMatch(
      /\.filmstrip\s*\{[\s\S]*?translate3d\(\s*0,\s*calc\(\(1\s*-\s*var\(--showcase-progress\)\)\s*\*\s*24px\)/,
    );
    expect(css).toMatch(
      /\.progressRule::after\s*\{[\s\S]*?scaleX\(\s*calc\(0\.15\s*\+\s*\(var\(--showcase-progress\)\s*\*\s*0\.85\)\)\s*\)/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.showcase\s*\{[\s\S]*?--showcase-progress:\s*1/,
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.showcase\s*\{[\s\S]*?--showcase-progress:\s*1/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.panel p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.ctaBlock p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.ctaBlock a\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 420px\)[\s\S]*?\.panel p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 420px\)[\s\S]*?\.destination span\s*\{[\s\S]*?font-size:\s*0\.7rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 420px\)[\s\S]*?\.ctaBlock p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 420px\)[\s\S]*?\.ctaBlock a\s*\{[\s\S]*?font-size:\s*1rem/,
    );
  });
});
