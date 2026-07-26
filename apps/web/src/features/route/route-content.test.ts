import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  getKaleiciRoute,
  KALEICI_FULL_ROUTE,
} from "./route-content";

function parseGlbJson(filename: string) {
  const bytes = readFileSync(resolve(process.cwd(), "public/models", filename));

  expect(bytes.subarray(0, 4).toString("ascii"), filename).toBe("glTF");
  expect(bytes.readUInt32LE(4), filename).toBe(2);
  expect(bytes.readUInt32LE(8), filename).toBe(bytes.length);

  const jsonLength = bytes.readUInt32LE(12);
  expect(bytes.readUInt32LE(16), filename).toBe(0x4e4f534a);

  return JSON.parse(
    bytes
      .subarray(20, 20 + jsonLength)
      .toString("utf8")
      .replace(/\u0000+$/u, "")
      .trim(),
  ) as { meshes?: unknown[]; nodes?: unknown[] };
}

describe("sample route content", () => {
  it("defines the complete Kaleiçi model-check journey in order", () => {
    expect(KALEICI_FULL_ROUTE.id).toBe("kaleici-full");
    expect(KALEICI_FULL_ROUTE.name).toBe("Kaleiçi Tam Rota");
    expect(KALEICI_FULL_ROUTE.duration).toBe("75 dk");
    expect(KALEICI_FULL_ROUTE.stops.map((stop) => stop.id)).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
      "old-marina",
      "yivli-minaret",
    ]);
    expect(new Set(KALEICI_FULL_ROUTE.stops.map((stop) => stop.model))).toHaveLength(6);
  });

  it("provides a complete story and transparent guide sample for every stop", () => {
    for (const stop of KALEICI_FULL_ROUTE.stops) {
      expect(stop.story).toHaveLength(2);
      expect(stop.guide.question.length).toBeGreaterThan(10);
      expect(stop.guide.answer.length).toBeGreaterThan(30);
      expect(stop.guide.disclosure).toBe("Örnek rehber yanıtı");
    }
  });

  it("maps every route stop to a valid GLB containing scene geometry", () => {
    for (const stop of KALEICI_FULL_ROUTE.stops) {
      const gltf = parseGlbJson(stop.model);

      expect(gltf.nodes?.length, `${stop.model} nodes`).toBeGreaterThan(0);
      expect(gltf.meshes?.length, `${stop.model} meshes`).toBeGreaterThan(0);
    }
  });

  it("builds curated route variants from the prepared GLB stops", () => {
    expect(
      getKaleiciRoute("photo-sunset").stops.map((stop) => stop.id),
    ).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "hidirlik-tower",
      "old-marina",
    ]);
    expect(getKaleiciRoute("history-culture").stops.at(-1)?.id).toBe(
      "yivli-minaret",
    );
    expect(getKaleiciRoute("not-a-plan")).toBe(KALEICI_FULL_ROUTE);
  });
});
