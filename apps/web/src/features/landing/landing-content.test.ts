import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  LANDING_COPY,
  LANDING_ROUTES,
  PILOT_STOPS,
  type PilotStopId,
} from "./landing-content";

const routeStopIds: readonly PilotStopId[] = LANDING_ROUTES.flatMap(
  (route) => route.stopIds,
);

const MODEL_READY_FILES = {
  "hadrian-gate": "hadrian-gate.glb",
  "hesapci-street": "hesapci-street.glb",
  "kesik-minare": "kesik-minare.glb",
  "hidirlik-tower": "hidirlik-tower.glb",
} as const satisfies Partial<Record<PilotStopId, string>>;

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

describe("landing content contract", () => {
  it("keeps the approved Antalya-first pilot story free of invented analytics", () => {
    expect(LANDING_COPY.headline).toBe("Antalya'yı okut. Hikâyenin içine gir.");
    expect(LANDING_COPY.pilotLabel).toBe("İlk canlı deneyim: Kaleiçi");
    expect(LANDING_COPY.primaryCta).toBe("Rotayı keşfet");

    expect(LANDING_ROUTES.map((route) => route.duration)).toEqual([
      "30–35 dk",
      "60 dk",
      "60 dk",
    ]);

    expect(PILOT_STOPS).toHaveLength(6);
    expect(new Set(PILOT_STOPS.map((stop) => stop.id)).size).toBe(6);
    expect(PILOT_STOPS.map((stop) => stop.id)).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
      "yivli-minaret",
      "old-marina",
    ]);
    expect(
      PILOT_STOPS.filter((stop) => stop.status === "model-ready").map((stop) => stop.id),
    ).toEqual(["hadrian-gate", "hesapci-street", "kesik-minare", "hidirlik-tower"]);
    expect(
      PILOT_STOPS.filter((stop) => stop.status === "expansion").map((stop) => stop.id),
    ).toEqual(["yivli-minaret", "old-marina"]);
    expect(routeStopIds).toEqual(expect.arrayContaining(PILOT_STOPS.map((stop) => stop.id)));

    const copy = JSON.stringify({ LANDING_COPY, LANDING_ROUTES, PILOT_STOPS });
    expect(copy).not.toMatch(/\b\d+(?:[.,]\d+)?\s*(?:%|puan|yorum|ziyaretçi|tarama|tamamlanma)\b/i);
  });

  it("maps every model-ready stop to a valid committed GLB with scene content", () => {
    const readyIds = PILOT_STOPS.filter(
      (stop) => stop.status === "model-ready",
    ).map((stop) => stop.id);

    expect(Object.keys(MODEL_READY_FILES)).toEqual(readyIds);
    expect(MODEL_READY_FILES).not.toHaveProperty("yivli-minaret");
    expect(MODEL_READY_FILES).not.toHaveProperty("old-marina");

    for (const filename of Object.values(MODEL_READY_FILES)) {
      const gltf = parseGlbJson(filename);
      expect(gltf.nodes?.length, `${filename} nodes`).toBeGreaterThan(0);
      expect(gltf.meshes?.length, `${filename} meshes`).toBeGreaterThan(0);
    }
  });
});
