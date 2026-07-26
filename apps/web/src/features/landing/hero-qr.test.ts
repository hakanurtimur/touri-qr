import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  HERO_QR_OPTIONS,
  HERO_QR_PAYLOAD,
  buildHeroQrSvg,
} from "../../../scripts/generate-hero-qr.mjs";

describe("Hadrian hero QR", () => {
  it("generates the committed SVG for the exact browser route", async () => {
    expect(HERO_QR_PAYLOAD).toBe("/experience/hadrian");
    expect(HERO_QR_OPTIONS).toMatchObject({
      errorCorrectionLevel: "M",
      margin: 4,
      type: "svg",
    });

    const generated = await buildHeroQrSvg();
    const committed = await readFile(
      resolve(process.cwd(), "public/images/landing/hadrian-route-qr.svg"),
      "utf8",
    );

    expect(generated).toBe(committed);
    expect(generated).toContain("<svg");
    expect(generated).not.toContain("<image");
  });
});
