import { describe, expect, it } from "vitest";
import type { AnonymousGuestSession } from "./dashboard-types";
import { buildDashboardSummary } from "./dashboard-analytics";
import { DEMO_HOTEL_SESSIONS } from "./dashboard-fixtures";

const SAMPLE_SESSIONS: readonly AnonymousGuestSession[] = [
  {
    id: "session-1",
    scannedAt: "2026-07-19T08:00:00.000Z",
    preferencesCompleted: true,
    preferences: {
      interests: ["local-food", "photography"],
      availableTime: "half-day",
      pace: "balanced",
      companion: "partner",
      budget: "balanced",
    },
    matchedExperienceId: "kaleici-pilot",
    returnToHotel: true,
    pilotRouteId: "quick-discovery",
    pilotRouteCompleted: true,
    pilotStopInteractions: ["hadrian-gate", "hesapci-street"],
    recommendationEvents: [
      {
        id: "kaleici-flavour-break",
        source: "city",
        outcome: "accepted",
      },
      {
        id: "demo-hotel-return",
        source: "hotel",
        outcome: "accepted",
      },
    ],
  },
  {
    id: "session-2",
    scannedAt: "2026-07-19T09:00:00.000Z",
    preferencesCompleted: true,
    preferences: {
      interests: ["local-food", "history-architecture"],
      availableTime: "half-day",
      pace: "relaxed",
      companion: "family",
      budget: "premium",
    },
    matchedExperienceId: "konyaalti-sunset",
    returnToHotel: false,
    pilotRouteId: "history-culture",
    pilotRouteCompleted: false,
    pilotStopInteractions: ["hadrian-gate"],
    recommendationEvents: [],
  },
  {
    id: "session-3",
    scannedAt: "2026-07-19T10:00:00.000Z",
    preferencesCompleted: true,
    preferences: {
      interests: ["photography"],
      availableTime: "full-day",
      pace: "balanced",
      companion: "partner",
      budget: "balanced",
    },
    matchedExperienceId: "perge",
    returnToHotel: false,
    pilotRouteId: null,
    pilotRouteCompleted: false,
    pilotStopInteractions: [],
    recommendationEvents: [],
  },
  {
    id: "session-4",
    scannedAt: "2026-07-19T11:00:00.000Z",
    preferencesCompleted: false,
    preferences: null,
    matchedExperienceId: null,
    returnToHotel: null,
    pilotRouteId: null,
    pilotRouteCompleted: false,
    pilotStopInteractions: [],
    recommendationEvents: [],
  },
];

describe("buildDashboardSummary", () => {
  it("derives the executive funnel and ranked demand from anonymous sessions", () => {
    const summary = buildDashboardSummary(SAMPLE_SESSIONS);

    expect(summary.metrics).toEqual({
      scans: 4,
      preferencesCompleted: 3,
      pilotStarts: 2,
      pilotCompletions: 1,
    });
    expect(summary.funnel.map((stage) => stage.stepConversion)).toEqual([
      100, 75, 67, 50,
    ]);
    expect(summary.funnel.map((stage) => stage.dropOff)).toEqual([
      0, 1, 1, 1,
    ]);
    expect(summary.routes.find((route) => route.id === "quick-discovery")).toMatchObject({
      starts: 1,
      completions: 1,
      completionRate: 100,
      share: 50,
      lowSample: true,
    });
    expect(summary.interests[0]).toMatchObject({
      id: "local-food",
      count: 2,
      share: 67,
    });
    expect(summary.preferenceHighlights.availableTime).toMatchObject({
      id: "half-day",
      count: 2,
      share: 67,
    });
    expect(summary.preferenceDistributions.availableTime).toEqual([
      { id: "half-day", label: "Yarım gün", count: 2, share: 67 },
      { id: "full-day", label: "Tam gün", count: 1, share: 33 },
    ]);
    expect(summary.hotelReturnPreference).toEqual({
      count: 1,
      share: 33,
    });
    expect(summary.landmarks[0]).toMatchObject({
      id: "hadrian-gate",
      count: 2,
      share: 100,
      eligibleStarts: 2,
    });
    expect(summary.recommendations).toEqual([
      {
        id: "kaleici-flavour-break",
        label: "Kaleiçi lezzet molası",
        source: "city",
        impressions: 1,
        accepts: 1,
        skips: 0,
        acceptanceRate: 100,
      },
      {
        id: "demo-hotel-return",
        label: "Otele dönüş seçeneği",
        source: "hotel",
        impressions: 1,
        accepts: 1,
        skips: 0,
        acceptanceRate: 100,
      },
    ]);
    expect(summary.journeyInsight).toEqual({
      largestAbsoluteDropLabel: "Tercihler tamamlandı",
      largestAbsoluteDrop: 1,
      largestRelativeDropLabel: "Hazır pilot tamamlandı",
      largestRelativeDropRate: 50,
    });
    expect(summary.opportunities.map((opportunity) => opportunity.id)).toEqual([
      "experience-gap",
      "local-food",
      "hotel-return",
    ]);
    expect(summary.opportunities[0]).toMatchObject({
      category: "Antalya deneyim ağı",
      title: "Konyaaltı sahil deneyimini doğrulama testine aç",
    });
    expect(
      summary.opportunities.map((opportunity) => opportunity.action).join(" "),
    ).not.toContain("partner");
  });

  it("returns a zero-safe empty summary when the period has no sessions", () => {
    const summary = buildDashboardSummary([]);

    expect(summary.metrics).toEqual({
      scans: 0,
      preferencesCompleted: 0,
      pilotStarts: 0,
      pilotCompletions: 0,
    });
    expect(summary.funnel.map((stage) => stage.stepConversion)).toEqual([
      0, 0, 0, 0,
    ]);
    expect(summary.funnel.map((stage) => stage.dropOff)).toEqual([
      0, 0, 0, 0,
    ]);
    expect(summary.interests).toEqual([]);
    expect(summary.experienceMatches).toEqual([]);
    expect(summary.experiencePortfolio).toEqual([
      expect.objectContaining({
        id: "kaleici-pilot",
        matchCount: 0,
        matchShare: 0,
        performance: { starts: 0, completions: 0 },
      }),
      expect.objectContaining({
        id: "konyaalti-sunset",
        matchCount: 0,
        matchShare: 0,
        performance: null,
        previewHref: null,
      }),
      expect.objectContaining({
        id: "duden-lara",
        matchCount: 0,
        matchShare: 0,
        performance: null,
        previewHref: null,
      }),
      expect.objectContaining({
        id: "perge",
        matchCount: 0,
        matchShare: 0,
        performance: null,
        previewHref: null,
      }),
      expect.objectContaining({
        id: "termessos",
        matchCount: 0,
        matchShare: 0,
        performance: null,
        previewHref: null,
      }),
      expect.objectContaining({
        id: "side",
        matchCount: 0,
        matchShare: 0,
        performance: null,
        previewHref: null,
      }),
    ]);
    expect(summary.routes).toEqual([]);
    expect(summary.landmarks).toEqual([]);
    expect(summary.recommendations).toEqual([]);
    expect(summary.preferenceDistributions).toEqual({
      availableTime: [],
      pace: [],
      companion: [],
      budget: [],
    });
    expect(summary.hotelReturnPreference).toEqual({
      count: 0,
      share: 0,
    });
    expect(summary.journeyInsight).toEqual({
      largestAbsoluteDropLabel: null,
      largestAbsoluteDrop: 0,
      largestRelativeDropLabel: null,
      largestRelativeDropRate: 0,
    });
    expect(summary.preferenceHighlights).toEqual({
      availableTime: null,
      pace: null,
      companion: null,
      budget: null,
    });
    expect(summary.opportunities).toEqual([]);
  });

  it("keeps coverage-gap copy aligned with the strongest non-ready match", () => {
    const sessions = SAMPLE_SESSIONS.map((session, index) =>
      index < 2
        ? { ...session, matchedExperienceId: "duden-lara" as const }
        : session,
    );
    const coverageGap = buildDashboardSummary(sessions).opportunities[0];

    expect(coverageGap).toMatchObject({
      id: "experience-gap",
      title: "Düden–Lara sahil deneyimini doğrulama testine aç",
      evidence:
        "2 / 3 tamamlanan demo tercihi Düden–Lara konseptiyle eşleşti; bu deneyim henüz hazır değil.",
      action:
        "Misafir tercih akışında Düden–Lara konsept kartını göster ve seçilme oranını ölç.",
    });
  });

  it("keeps the demo totals derived from the fixture rather than UI constants", () => {
    const summary = buildDashboardSummary(DEMO_HOTEL_SESSIONS);

    expect(summary.metrics).toEqual({
      scans: 126,
      preferencesCompleted: 94,
      pilotStarts: 73,
      pilotCompletions: 48,
    });
    expect(
      summary.experienceMatches.map(({ id, count, share }) => ({
        id,
        count,
        share,
      })),
    ).toEqual([
      { id: "kaleici-pilot", count: 28, share: 30 },
      { id: "konyaalti-sunset", count: 19, share: 20 },
      { id: "perge", count: 14, share: 15 },
      { id: "duden-lara", count: 14, share: 15 },
      { id: "side", count: 10, share: 11 },
      { id: "termessos", count: 9, share: 10 },
    ]);
    expect(summary.opportunities[0]).toMatchObject({
      id: "experience-gap",
      category: "Antalya deneyim ağı",
      title: "Konyaaltı sahil deneyimini doğrulama testine aç",
      evidence:
        "19 / 94 tamamlanan demo tercihi Konyaaltı konseptiyle eşleşti; bu deneyim henüz hazır değil.",
    });
    expect(
      summary.experiencePortfolio
        .filter(({ status }) => status !== "ready-pilot")
        .every(
          ({ performance, previewHref }) =>
            performance === null && previewHref === null,
        ),
    ).toBe(true);
    expect(
      summary.routes.map(({ id, starts, completions, share, lowSample }) => ({
        id,
        starts,
        completions,
        share,
        lowSample,
      })),
    ).toEqual([
      {
        id: "quick-discovery",
        starts: 29,
        completions: 19,
        share: 40,
        lowSample: false,
      },
      {
        id: "history-culture",
        starts: 22,
        completions: 14,
        share: 30,
        lowSample: false,
      },
      {
        id: "photo-sunset",
        starts: 15,
        completions: 10,
        share: 21,
        lowSample: false,
      },
      {
        id: "kaleici-full",
        starts: 7,
        completions: 5,
        share: 10,
        lowSample: true,
      },
    ]);
    expect(summary.landmarks.find(({ id }) => id === "kesik-minare")).toMatchObject({
      eligibleStarts: 58,
    });
    expect(summary.recommendations.map(({ id }) => id)).toEqual([
      "kaleici-flavour-break",
      "demo-hotel-return",
    ]);
  });
});
