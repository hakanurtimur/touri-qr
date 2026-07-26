import type {
  AvailableTime,
  BudgetPreference,
  Companion,
  Interest,
  Pace,
} from "../onboarding/onboarding-types";
import {
  getKaleiciRoute,
  type KaleiciPlanId,
} from "../route/route-content";
import type { AntalyaExperienceId } from "./antalya-experience-catalog";
import type {
  AnonymousGuestSession,
  DashboardPreferences,
  DashboardRecommendationEvent,
} from "./dashboard-types";

const ROUTE_CYCLE: readonly KaleiciPlanId[] = [
  "quick-discovery",
  "history-culture",
  "photo-sunset",
  "quick-discovery",
  "kaleici-full",
  "quick-discovery",
  "history-culture",
  "photo-sunset",
  "quick-discovery",
  "history-culture",
];

const EXPERIENCE_MATCHES: readonly AntalyaExperienceId[] = [
  ...Array<AntalyaExperienceId>(28).fill("kaleici-pilot"),
  ...Array<AntalyaExperienceId>(19).fill("konyaalti-sunset"),
  ...Array<AntalyaExperienceId>(14).fill("perge"),
  ...Array<AntalyaExperienceId>(14).fill("duden-lara"),
  ...Array<AntalyaExperienceId>(10).fill("side"),
  ...Array<AntalyaExperienceId>(9).fill("termessos"),
];

const PRIMARY_INTEREST_CYCLE: readonly Interest[] = [
  "local-food",
  "photography",
  "history-architecture",
  "local-food",
  "sea-scenery",
  "local-food",
  "photography",
  "history-architecture",
  "local-food",
  "local-life",
];

const SECONDARY_INTEREST_CYCLE: readonly Interest[] = [
  "photography",
  "local-food",
  "local-life",
  "history-architecture",
  "sea-scenery",
  "local-food",
  "photography",
  "history-architecture",
  "sea-scenery",
  "local-food",
];

const AVAILABLE_TIME_CYCLE: readonly AvailableTime[] = [
  "two-three-hours",
  "half-day",
  "full-day",
  "half-day",
];

const PACE_CYCLE: readonly Pace[] = [
  "balanced",
  "relaxed",
  "balanced",
  "intense",
];

const COMPANION_CYCLE: readonly Companion[] = [
  "partner",
  "family",
  "friends",
  "solo",
  "partner",
];

const BUDGET_CYCLE: readonly BudgetPreference[] = [
  "balanced",
  "premium",
  "economic",
  "balanced",
];

function itemAt<T>(items: readonly T[], index: number): T {
  return items[index % items.length] as T;
}

function buildPreferences(index: number): DashboardPreferences {
  return {
    interests: Array.from(
      new Set([
        itemAt(PRIMARY_INTEREST_CYCLE, index),
        itemAt(SECONDARY_INTEREST_CYCLE, index),
      ]),
    ),
    availableTime: itemAt(AVAILABLE_TIME_CYCLE, index),
    pace: itemAt(PACE_CYCLE, index),
    companion: itemAt(COMPANION_CYCLE, index),
    budget: itemAt(BUDGET_CYCLE, index),
  };
}

function buildScanTimestamp(index: number): string {
  const dayOffset = Math.floor(index / 18);
  const hour = 8 + (index % 12);
  const minute = (index * 7) % 60;

  return new Date(Date.UTC(2026, 6, 19 + dayOffset, hour, minute)).toISOString();
}

function buildSession(index: number): AnonymousGuestSession {
  const preferencesCompleted = index < 94;
  const matchedExperienceId = preferencesCompleted
    ? itemAt(EXPERIENCE_MATCHES, index)
    : null;
  const pilotRouteId = index < 73 ? itemAt(ROUTE_CYCLE, index) : null;
  const routeStops = pilotRouteId ? getKaleiciRoute(pilotRouteId).stops : [];
  const pilotRouteCompleted = index < 48;
  const returnToHotel = preferencesCompleted ? index % 3 !== 0 : null;
  const interactionCount = pilotRouteCompleted
    ? routeStops.length
    : routeStops.length > 0
      ? 1 + (index % routeStops.length)
      : 0;
  const pilotStopInteractions = routeStops
    .slice(0, interactionCount)
    .map((stop) => stop.id);
  const recommendationEvents: DashboardRecommendationEvent[] = [];

  if (pilotStopInteractions.includes("hesapci-street")) {
    recommendationEvents.push({
      id: "kaleici-flavour-break",
      source: "city",
      outcome: index % 3 === 0 ? "skipped" : "accepted",
    });
  }

  if (pilotRouteCompleted && returnToHotel) {
    recommendationEvents.push({
      id: "demo-hotel-return",
      source: "hotel",
      outcome: index % 4 === 0 ? "skipped" : "accepted",
    });
  }

  return {
    id: `session-${index + 1}`,
    scannedAt: buildScanTimestamp(index),
    preferencesCompleted,
    preferences: preferencesCompleted ? buildPreferences(index) : null,
    matchedExperienceId,
    returnToHotel,
    pilotRouteId,
    pilotRouteCompleted,
    pilotStopInteractions,
    recommendationEvents,
  };
}

export const DEMO_HOTEL_SESSIONS: readonly AnonymousGuestSession[] =
  Array.from({ length: 126 }, (_, index) => buildSession(index));
