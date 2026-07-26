import type {
  AvailableTime,
  BudgetPreference,
  Companion,
  Interest,
  Pace,
} from "../onboarding/onboarding-types";
import type { StaticRecommendationId } from "../recommendations/static-recommendations";
import type { KaleiciPlanId, RouteStopId } from "../route/route-content";
import type { AntalyaExperienceId } from "./antalya-experience-catalog";

export interface DashboardPreferences {
  readonly interests: readonly Interest[];
  readonly availableTime: AvailableTime;
  readonly pace: Pace;
  readonly companion: Companion;
  readonly budget: BudgetPreference;
}

export interface DashboardRecommendationEvent {
  readonly id: StaticRecommendationId;
  readonly source: "city" | "hotel";
  readonly outcome: "accepted" | "skipped";
}

export interface AnonymousGuestSession {
  readonly id: `session-${number}`;
  readonly scannedAt: string;
  readonly preferencesCompleted: boolean;
  readonly preferences: DashboardPreferences | null;
  readonly matchedExperienceId: AntalyaExperienceId | null;
  readonly returnToHotel: boolean | null;
  readonly pilotRouteId: KaleiciPlanId | null;
  readonly pilotRouteCompleted: boolean;
  readonly pilotStopInteractions: readonly RouteStopId[];
  readonly recommendationEvents: readonly DashboardRecommendationEvent[];
}
