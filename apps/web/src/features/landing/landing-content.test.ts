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
});
