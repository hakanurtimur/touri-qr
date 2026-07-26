import type {
  KaleiciPlanId,
  RouteStopId,
} from "../route/route-content";
import type { ExperienceMode } from "../route/route-experience-query";

export type { ExperienceMode } from "../route/route-experience-query";

export type Companion = "solo" | "partner" | "family" | "friends";
export type AvailableTime =
  | "two-three-hours"
  | "half-day"
  | "full-day"
  | "multi-day";
export type Interest =
  | "history-architecture"
  | "photography"
  | "local-food"
  | "sea-scenery"
  | "hidden-places"
  | "local-life"
  | "shopping"
  | "nightlife";
export type ExperienceStyle = "popular" | "local" | "hidden" | "mixed";
export type Pace = "relaxed" | "balanced" | "intense";
export type WalkingPreference = "minimum" | "medium" | "high";
export type TransportPreference =
  | "automatic"
  | "walking"
  | "public-transport"
  | "taxi"
  | "car";
export type SpecialNeed =
  | "children"
  | "accessibility"
  | "pet"
  | "avoid-long-walks"
  | "none";
export type BudgetPreference = "economic" | "balanced" | "premium" | "custom";
export type FoodPreference =
  | "anything"
  | "vegetarian"
  | "vegan"
  | "halal"
  | "gluten-free"
  | "no-food";
export type StartPoint = "hotel" | "custom";

export interface OnboardingAnswers {
  companion: Companion | null;
  availableTime: AvailableTime | null;
  interests: Interest[];
  experienceStyle: ExperienceStyle;
  pace: Pace;
  walking: WalkingPreference;
  transport: TransportPreference;
  needs: SpecialNeed[];
  budget: BudgetPreference;
  customBudget: string;
  foodPreferences: FoodPreference[];
  foodNote: string;
  startPoint: StartPoint;
  customStart: string;
  returnToHotel: boolean;
  experienceMode: ExperienceMode;
}

export interface GeneratedKaleiciPlan {
  id: KaleiciPlanId;
  title: string;
  reason: string;
  duration: string;
  effort: string;
  stopIds: readonly RouteStopId[];
  experienceHref: string;
}

export const INITIAL_ONBOARDING_ANSWERS: OnboardingAnswers = {
  companion: null,
  availableTime: null,
  interests: [],
  experienceStyle: "mixed",
  pace: "balanced",
  walking: "medium",
  transport: "automatic",
  needs: ["none"],
  budget: "balanced",
  customBudget: "",
  foodPreferences: ["anything"],
  foodNote: "",
  startPoint: "hotel",
  customStart: "",
  returnToHotel: true,
  experienceMode: "3d",
};
