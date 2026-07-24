import { describe, expect, it } from "vitest";
import {
  HADRIAN_BOUNDS,
  clampHeroProgress,
  createHeroPose,
  getHeroPose,
  writeHeroPose,
} from "./hero-motion";

describe("hero motion contract", () => {
  it("clamps normalized progress and maps the measured gate bounds to deterministic poses", () => {
    expect(clampHeroProgress(-0.25)).toBe(0);
    expect(clampHeroProgress(1.25)).toBe(1);
    expect(clampHeroProgress(Number.NaN)).toBe(0);

    const start = getHeroPose(-1);
    const end = getHeroPose(2);

    expect(HADRIAN_BOUNDS).toEqual({
      min: [-6.9, 0, -2.4],
      max: [6.9, 8, 2.4],
      center: [0, 4, 0],
      size: [13.8, 8, 4.8],
    });
    expect(start.model.position).toEqual([1.38, -4, -0.24]);
    expect(start.camera.position).toEqual([8.28, 4.8, 22.8]);
    expect(end.model.position).toEqual([-0.69, -4, 0.24]);
    expect(end.camera.position).toEqual([0.69, 2.4, 10.8]);
    expect(getHeroPose(-1)).toEqual(getHeroPose(0));
    expect(getHeroPose(2)).toEqual(getHeroPose(1));
  });

  it("writes midpoint interpolation into the same reusable pose object", () => {
    const target = createHeroPose();
    const cameraPosition = target.camera.position;
    const cameraTarget = target.camera.target;
    const modelPosition = target.model.position;
    const modelRotation = target.model.rotation;

    const result = writeHeroPose(target, 0.5);

    expect(result).toBe(target);
    expect(result.camera.position).toBe(cameraPosition);
    expect(result.camera.target).toBe(cameraTarget);
    expect(result.model.position).toBe(modelPosition);
    expect(result.model.rotation).toBe(modelRotation);
    expect(result).toEqual({
      camera: {
        position: [4.485, 3.6, 16.8],
        target: [0, -0.65, 0],
      },
      model: {
        position: [0.345, -4, 0],
        rotation: [0, -0.08, 0],
      },
    });
  });
});
