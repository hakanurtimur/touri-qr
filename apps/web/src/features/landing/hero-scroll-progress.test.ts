import { describe, expect, it } from "vitest";
import { calculateHeroProgress } from "./hero-scroll-progress";

describe("calculateHeroProgress", () => {
  it("maps the desktop sticky interval to a clamped zero-to-one value", () => {
    expect(
      calculateHeroProgress({
        top: 0,
        height: 1350,
        viewportHeight: 900,
      }),
    ).toBe(0);
    expect(
      calculateHeroProgress({
        top: -225,
        height: 1350,
        viewportHeight: 900,
      }),
    ).toBe(0.5);
    expect(
      calculateHeroProgress({
        top: -900,
        height: 1350,
        viewportHeight: 900,
      }),
    ).toBe(1);
    expect(
      calculateHeroProgress({
        top: 120,
        height: 1350,
        viewportHeight: 900,
      }),
    ).toBe(0);
  });
});
