// @vitest-environment happy-dom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RouteFeedbackPanel } from "./RouteFeedbackPanel";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (
    globalThis as typeof globalThis & {
      IS_REACT_ACT_ENVIRONMENT: boolean;
    }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
});

describe("RouteFeedbackPanel", () => {
  it("uses a real form with five labelled ratings and a disabled submit", () => {
    act(() => {
      root.render(<RouteFeedbackPanel mode="simple" plan="photo-sunset" />);
    });

    expect(container.querySelector("form")).not.toBeNull();
    expect(
      container.querySelectorAll('button[aria-label*="5 üzerinden"]'),
    ).toHaveLength(5);
    expect(
      container.querySelector<HTMLButtonElement>('button[type="submit"]')
        ?.disabled,
    ).toBe(true);
    expect(container.textContent).toContain("Demo cihazında saklanır");
    expect(container.querySelector("textarea")?.maxLength).toBe(280);
  });

  it("confirms receipt even when local storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage disabled");
    });

    act(() => {
      root.render(<RouteFeedbackPanel mode="3d" plan="kaleici-full" />);
    });

    const rating = container.querySelector<HTMLButtonElement>(
      'button[aria-label="5 üzerinden 4 puan"]',
    );
    const form = container.querySelector("form");

    act(() => rating?.click());
    act(() => form?.requestSubmit());

    expect(container.textContent).toContain(
      "Demo geri bildirimin alındı; bu cihazda saklanamadı.",
    );
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull();
  });
});
