// @vitest-environment happy-dom

import { describe, expect, it, vi } from "vitest";
import { registerWebGLContextLoss } from "./hero-webgl-events";

describe("hero WebGL context loss", () => {
  it("prevents the loss, reports failure, and removes the listener on cleanup", () => {
    const canvas = document.createElement("canvas");
    const onFailure = vi.fn();
    const cleanup = registerWebGLContextLoss(canvas, onFailure);
    const firstLoss = new Event("webglcontextlost", { cancelable: true });

    expect(canvas.dispatchEvent(firstLoss)).toBe(false);
    expect(firstLoss.defaultPrevented).toBe(true);
    expect(onFailure).toHaveBeenCalledTimes(1);

    cleanup();
    const lossAfterCleanup = new Event("webglcontextlost", {
      cancelable: true,
    });

    expect(canvas.dispatchEvent(lossAfterCleanup)).toBe(true);
    expect(lossAfterCleanup.defaultPrevented).toBe(false);
    expect(onFailure).toHaveBeenCalledTimes(1);
  });
});
