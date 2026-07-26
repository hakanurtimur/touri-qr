import { describe, expect, it } from "vitest";
import { getKaleiciRoute } from "../route/route-content";
import { DEMO_HOTEL_SESSIONS } from "./dashboard-fixtures";
import { ANTALYA_EXPERIENCES } from "./antalya-experience-catalog";

const FORBIDDEN_KEYS = [
  "name",
  "email",
  "phone",
  "room",
  "deviceId",
  "freeText",
];

describe("DEMO_HOTEL_SESSIONS", () => {
  it("represents 126 anonymous scans across a seven-day demo window", () => {
    expect(DEMO_HOTEL_SESSIONS).toHaveLength(126);
    expect(
      new Set(DEMO_HOTEL_SESSIONS.map((session) => session.id)).size,
    ).toBe(126);
    expect(DEMO_HOTEL_SESSIONS[0]?.scannedAt.startsWith("2026-07-19")).toBe(
      true,
    );
    expect(
      DEMO_HOTEL_SESSIONS.at(-1)?.scannedAt.startsWith("2026-07-25"),
    ).toBe(true);
  });

  it("contains no personally identifying guest fields", () => {
    for (const session of DEMO_HOTEL_SESSIONS) {
      for (const key of FORBIDDEN_KEYS) {
        expect(Object.prototype.hasOwnProperty.call(session, key)).toBe(false);
      }
    }
  });

  it("assigns every completed preference one deterministic Antalya experience match", () => {
    const completed = DEMO_HOTEL_SESSIONS.filter(
      ({ preferencesCompleted }) => preferencesCompleted,
    );

    expect(completed.every(({ matchedExperienceId }) => matchedExperienceId)).toBe(
      true,
    );
    expect(
      Object.fromEntries(
        ANTALYA_EXPERIENCES.map(({ id }) => [
          id,
          completed.filter(({ matchedExperienceId }) => matchedExperienceId === id)
            .length,
        ]),
      ),
    ).toEqual({
      "kaleici-pilot": 28,
      "konyaalti-sunset": 19,
      perge: 14,
      "duden-lara": 14,
      side: 10,
      termessos: 9,
    });
  });

  it("keeps route completion, stop reach, and recommendation events internally consistent", () => {
    for (const session of DEMO_HOTEL_SESSIONS) {
      expect(session.pilotRouteCompleted && !session.pilotRouteId).toBe(false);
      expect(Boolean(session.pilotRouteId) && !session.preferencesCompleted).toBe(
        false,
      );
      expect(
        new Set(session.pilotStopInteractions).size,
      ).toBe(session.pilotStopInteractions.length);

      if (!session.pilotRouteId) {
        expect(session.pilotStopInteractions).toEqual([]);
        expect(session.recommendationEvents).toEqual([]);
        continue;
      }

      const stopIds = getKaleiciRoute(session.pilotRouteId).stops.map(
        (stop) => stop.id,
      );

      expect(session.pilotStopInteractions).toEqual(
        stopIds.slice(0, session.pilotStopInteractions.length),
      );

      if (session.pilotRouteCompleted) {
        expect(session.pilotStopInteractions).toEqual(stopIds);
      }

      const hotelReturnEvent = session.recommendationEvents.find(
        (event) => event.id === "demo-hotel-return",
      );

      if (hotelReturnEvent) {
        expect(session.returnToHotel).toBe(true);
        expect(session.pilotRouteCompleted).toBe(true);
        expect(hotelReturnEvent.source).toBe("hotel");
      }
    }
  });
});
