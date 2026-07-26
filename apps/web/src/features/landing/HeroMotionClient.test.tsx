// @vitest-environment happy-dom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HeroMotionClient from "./HeroMotionClient";

function installHero() {
  document.body.innerHTML = `
    <section data-city-showcase-hero></section>
    <div id="motion-root"></div>
  `;

  return {
    hero: document.querySelector<HTMLElement>("[data-city-showcase-hero]")!,
    mountNode: document.querySelector<HTMLElement>("#motion-root")!,
  };
}

function mediaQuery(reducedMotion: boolean, desktop = false) {
  return vi.fn((query: string) => ({
    matches:
      (query === "(prefers-reduced-motion: reduce)" && reducedMotion) ||
      (query === "(min-width: 900px)" && desktop),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

function mutableDesktopMediaQuery(initialDesktop: boolean) {
  let desktop = initialDesktop;
  const desktopListeners = new Set<(event: MediaQueryListEvent) => void>();

  const matchMedia = vi.fn((query: string) => {
    const isDesktopQuery = query === "(min-width: 900px)";

    return {
      get matches() {
        return isDesktopQuery ? desktop : false;
      },
      media: query,
      onchange: null,
      addEventListener: vi.fn(
        (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          if (isDesktopQuery) {
            desktopListeners.add(listener);
          }
        },
      ),
      removeEventListener: vi.fn(
        (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          desktopListeners.delete(listener);
        },
      ),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
  }) as unknown as typeof window.matchMedia;

  return {
    matchMedia,
    setDesktop(nextDesktop: boolean) {
      desktop = nextDesktop;
      const event = {
        matches: nextDesktop,
        media: "(min-width: 900px)",
      } as MediaQueryListEvent;

      desktopListeners.forEach((listener) => listener(event));
    },
  };
}

describe("HeroMotionClient", () => {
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

  it("renders the complete static showcase state for reduced motion", async () => {
    const { hero, mountNode } = installHero();

    vi.spyOn(window, "matchMedia").mockImplementation(mediaQuery(true, true));

    root = createRoot(mountNode);
    await act(async () => root?.render(<HeroMotionClient />));

    expect(hero.style.getPropertyValue("--hero-progress")).toBe("1");
  });

  it("renders the complete static showcase state below desktop width", async () => {
    const { hero, mountNode } = installHero();

    vi.spyOn(window, "matchMedia").mockImplementation(mediaQuery(false, false));

    root = createRoot(mountNode);
    await act(async () => root?.render(<HeroMotionClient />));

    expect(hero.style.getPropertyValue("--hero-progress")).toBe("1");
  });

  it("switches to the complete static state when a desktop viewport becomes mobile", async () => {
    const { hero, mountNode } = installHero();
    const viewport = mutableDesktopMediaQuery(true);

    vi.spyOn(window, "matchMedia").mockImplementation(viewport.matchMedia);

    root = createRoot(mountNode);
    await act(async () => root?.render(<HeroMotionClient />));
    await act(async () => viewport.setDesktop(false));

    expect(hero.style.getPropertyValue("--hero-progress")).toBe("1");
  });
});
