import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const motionSource = readFileSync(new URL("./useHeroScroll.ts", import.meta.url), "utf8");
const landingStyles = readFileSync(
  new URL("./landing.module.css", import.meta.url),
  "utf8",
);

describe("landing motion integration", () => {
  it("draws the route master and branches with a scrubbed, unpinned timeline", () => {
    expect(motionSource).toContain("[data-route-path-master]");
    expect(motionSource).toContain("[data-route-path-branch]");
    expect(motionSource).toMatch(/trigger:\s*routeField/);
    expect(motionSource).toMatch(/scrub:\s*0\.9/);
    expect(motionSource).toMatch(/pin:\s*false/);
    expect(motionSource).toContain("strokeDashoffset");
  });

  it("keeps server content visible and restores final route styles for reduced motion", () => {
    expect(motionSource).toContain("[data-motion-section]");
    expect(motionSource).toContain("prefers-reduced-motion: reduce");
    expect(motionSource).toMatch(/strokeDashoffset:\s*0/);
    expect(motionSource).toContain("clearProps");
    expect(landingStyles).not.toMatch(
      /\[data-motion-section[^\]]*\][^{]*\{[^}]*opacity:\s*0/,
    );
  });

  it("defines semantic layers and a short-landscape composition", () => {
    expect(landingStyles).toContain("--z-skip-link:");
    expect(landingStyles).toContain("--z-header:");
    expect(landingStyles).toContain("--z-content:");
    expect(landingStyles).toMatch(
      /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*520px\)/,
    );
  });
});
