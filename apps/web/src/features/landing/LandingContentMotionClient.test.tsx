// @vitest-environment happy-dom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LandingContentMotionClient from "./LandingContentMotionClient";

const DESKTOP_QUERY = "(min-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type MediaListener = (event: MediaQueryListEvent) => void;

function installLanding({ withRoot = true } = {}) {
  document.body.innerHTML = `
    ${
      withRoot
        ? `<div data-landing-root>
            <section data-content-section="first"></section>
            <section data-content-section="second"></section>
          </div>`
        : ""
    }
    <section data-content-section="outside"></section>
    <div id="content-motion-root"></div>
  `;

  return {
    sections: Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-landing-root] [data-content-section]",
      ),
    ),
    outside: document.querySelector<HTMLElement>("[data-content-section=outside]")!,
    mountNode: document.querySelector<HTMLElement>("#content-motion-root")!,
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

function rect(top: number): DOMRect {
  return {
    x: 0,
    y: top,
    top,
    right: 1440,
    bottom: top + 900,
    left: 0,
    width: 1440,
    height: 900,
    toJSON: () => ({}),
  } as DOMRect;
}

describe("LandingContentMotionClient", () => {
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

  it("does nothing when the landing root is absent", async () => {
    const { outside, mountNode } = installLanding({ withRoot: false });
    const matchMedia = vi.spyOn(window, "matchMedia");

    root = createRoot(mountNode);
    await act(async () => root?.render(<LandingContentMotionClient />));

    expect(matchMedia).not.toHaveBeenCalled();
    expect(outside.style.getPropertyValue("--content-progress")).toBe("");
  });

  it("updates every root-scoped section with clamped desktop progress through one frame", async () => {
    const { sections, outside, mountNode } = installLanding();
    const media = createMediaQueries({ desktop: true, reducedMotion: false });
    const frames: FrameRequestCallback[] = [];
    const tops = [450, 1_200];

    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 900,
    });
    sections.forEach((section, index) => {
      section.getBoundingClientRect = vi.fn(() => rect(tops[index]));
    });
    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });

    root = createRoot(mountNode);
    await act(async () => root?.render(<LandingContentMotionClient />));

    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
    window.dispatchEvent(new Event("scroll"));
    expect(frames).toHaveLength(1);

    await act(async () => frames.shift()?.(0));
    expect(sections.map((section) => section.style.getPropertyValue("--content-progress"))).toEqual([
      "0.5000",
      "0.0000",
    ]);
    expect(outside.style.getPropertyValue("--content-progress")).toBe("");

    tops[0] = -180;
    tops[1] = 225;
    window.dispatchEvent(new Event("scroll"));
    expect(frames).toHaveLength(1);
    await act(async () => frames.shift()?.(16));
    expect(sections.map((section) => section.style.getPropertyValue("--content-progress"))).toEqual([
      "1.0000",
      "0.7500",
    ]);
  });

  it("sets every section to the final state for mobile and reduced motion", async () => {
    const { sections, mountNode } = installLanding();
    const media = createMediaQueries({ desktop: false, reducedMotion: false });

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    root = createRoot(mountNode);
    await act(async () => root?.render(<LandingContentMotionClient />));

    expect(sections.map((section) => section.style.getPropertyValue("--content-progress"))).toEqual([
      "1",
      "1",
    ]);

    await act(async () => media.setDesktop(true));
    await act(async () => media.setReducedMotion(true));
    expect(sections.map((section) => section.style.getPropertyValue("--content-progress"))).toEqual([
      "1",
      "1",
    ]);
  });

  it("reconfigures desktop progress through reduced-motion and viewport media changes", async () => {
    const { sections, mountNode } = installLanding();
    const media = createMediaQueries({ desktop: true, reducedMotion: false });
    const frames: FrameRequestCallback[] = [];

    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 800,
    });
    sections.forEach((section) => {
      section.getBoundingClientRect = vi.fn(() => rect(400));
    });
    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });

    root = createRoot(mountNode);
    await act(async () => root?.render(<LandingContentMotionClient />));
    await act(async () => frames.shift()?.(0));
    expect(sections[0].style.getPropertyValue("--content-progress")).toBe("0.5000");

    await act(async () => media.setReducedMotion(true));
    expect(sections[0].style.getPropertyValue("--content-progress")).toBe("1");

    await act(async () => media.setReducedMotion(false));
    expect(frames).toHaveLength(1);
    await act(async () => frames.shift()?.(8));
    expect(sections[0].style.getPropertyValue("--content-progress")).toBe("0.5000");

    await act(async () => media.setDesktop(false));
    expect(sections[0].style.getPropertyValue("--content-progress")).toBe("1");

    await act(async () => media.setDesktop(true));
    expect(frames).toHaveLength(1);
    await act(async () => frames.shift()?.(16));
    expect(sections[0].style.getPropertyValue("--content-progress")).toBe("0.5000");
  });

  it("removes listeners, cancels a pending frame, and clears inline progress on unmount", async () => {
    const { sections, mountNode } = installLanding();
    const media = createMediaQueries({ desktop: true, reducedMotion: false });
    const cancelAnimationFrame = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => undefined);
    const removeEventListener = vi.spyOn(window, "removeEventListener");

    vi.spyOn(window, "matchMedia").mockImplementation(media.matchMedia);
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(41);

    root = createRoot(mountNode);
    await act(async () => root?.render(<LandingContentMotionClient />));

    expect(media.listenerCount(DESKTOP_QUERY)).toBe(1);
    expect(media.listenerCount(REDUCED_MOTION_QUERY)).toBe(1);

    await act(async () => root?.unmount());
    root = undefined;

    expect(media.listenerCount(DESKTOP_QUERY)).toBe(0);
    expect(media.listenerCount(REDUCED_MOTION_QUERY)).toBe(0);
    expect(cancelAnimationFrame).toHaveBeenCalledWith(41);
    expect(removeEventListener).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function),
    );
    expect(removeEventListener).toHaveBeenCalledWith(
      "resize",
      expect.any(Function),
    );
    expect(sections.map((section) => section.style.getPropertyValue("--content-progress"))).toEqual([
      "",
      "",
    ]);
  });
});
