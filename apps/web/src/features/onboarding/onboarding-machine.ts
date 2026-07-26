import {
  INITIAL_ONBOARDING_ANSWERS,
  type AvailableTime,
  type BudgetPreference,
  type Companion,
  type ExperienceStyle,
  type ExperienceMode,
  type FoodPreference,
  type Interest,
  type OnboardingAnswers,
  type Pace,
  type SpecialNeed,
  type StartPoint,
  type TransportPreference,
  type WalkingPreference,
} from "./onboarding-types";

export const ONBOARDING_SCREEN_COUNT = 6;

export type OnboardingScreen = 0 | 1 | 2 | 3 | 4 | 5;
export type OnboardingPhase = "questions" | "generating" | "result";

export interface OnboardingState {
  screen: OnboardingScreen;
  phase: OnboardingPhase;
  direction: "forward" | "backward";
  validationVisible: boolean;
  answers: OnboardingAnswers;
}

export type OnboardingAction =
  | { type: "NEXT" }
  | { type: "BACK" }
  | { type: "START_GENERATING" }
  | { type: "SHOW_RESULT" }
  | { type: "RESTART" }
  | { type: "SET_COMPANION"; companion: Companion }
  | { type: "SET_AVAILABLE_TIME"; availableTime: AvailableTime }
  | { type: "TOGGLE_INTEREST"; interest: Interest }
  | { type: "SET_EXPERIENCE_STYLE"; style: ExperienceStyle }
  | { type: "SET_PACE"; pace: Pace }
  | { type: "SET_WALKING"; walking: WalkingPreference }
  | { type: "SET_TRANSPORT"; transport: TransportPreference }
  | { type: "TOGGLE_NEED"; need: SpecialNeed }
  | { type: "SET_BUDGET"; budget: BudgetPreference }
  | { type: "SET_CUSTOM_BUDGET"; value: string }
  | { type: "TOGGLE_FOOD"; food: FoodPreference }
  | { type: "SET_FOOD_NOTE"; value: string }
  | { type: "SET_START_POINT"; startPoint: StartPoint }
  | { type: "SET_CUSTOM_START"; value: string }
  | { type: "SET_RETURN_TO_HOTEL"; value: boolean }
  | { type: "SET_EXPERIENCE_MODE"; experienceMode: ExperienceMode };

export const initialOnboardingState: OnboardingState = {
  screen: 0,
  phase: "questions",
  direction: "forward",
  validationVisible: false,
  answers: INITIAL_ONBOARDING_ANSWERS,
};

export function canContinue(
  screen: OnboardingScreen,
  answers: OnboardingAnswers,
): boolean {
  switch (screen) {
    case 0:
      return true;
    case 1:
      return answers.companion !== null && answers.availableTime !== null;
    case 2:
      return answers.interests.length >= 2;
    case 3:
      return true;
    case 4:
      return (
        answers.needs.length > 0 &&
        (answers.budget !== "custom" ||
          Number.parseInt(answers.customBudget, 10) > 0)
      );
    case 5:
      return (
        answers.startPoint === "hotel" ||
        answers.customStart.trim().length > 1
      );
  }
}

function updateAnswers(
  state: OnboardingState,
  patch: Partial<OnboardingAnswers>,
): OnboardingState {
  return {
    ...state,
    validationVisible: false,
    answers: {
      ...state.answers,
      ...patch,
    },
  };
}

function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((current) => current !== value)
    : [...values, value];
}

function toggleNeed(needs: SpecialNeed[], need: SpecialNeed): SpecialNeed[] {
  if (need === "none") {
    return ["none"];
  }

  return toggleValue(
    needs.filter((current) => current !== "none"),
    need,
  );
}

function toggleFood(
  preferences: FoodPreference[],
  food: FoodPreference,
): FoodPreference[] {
  if (food === "anything" || food === "no-food") {
    return [food];
  }

  const next = toggleValue(
    preferences.filter(
      (current) => current !== "anything" && current !== "no-food",
    ),
    food,
  );

  return next.length > 0 ? next : ["anything"];
}

export function onboardingReducer(
  state: OnboardingState,
  action: OnboardingAction,
): OnboardingState {
  switch (action.type) {
    case "NEXT":
      if (!canContinue(state.screen, state.answers)) {
        return { ...state, validationVisible: true };
      }

      return {
        ...state,
        screen: Math.min(5, state.screen + 1) as OnboardingScreen,
        direction: "forward",
        validationVisible: false,
      };
    case "BACK":
      return {
        ...state,
        screen: Math.max(0, state.screen - 1) as OnboardingScreen,
        direction: "backward",
        validationVisible: false,
      };
    case "START_GENERATING":
      return canContinue(5, state.answers)
        ? { ...state, phase: "generating", validationVisible: false }
        : { ...state, validationVisible: true };
    case "SHOW_RESULT":
      return { ...state, phase: "result", direction: "forward" };
    case "RESTART":
      return initialOnboardingState;
    case "SET_COMPANION":
      return updateAnswers(state, { companion: action.companion });
    case "SET_AVAILABLE_TIME":
      return updateAnswers(state, { availableTime: action.availableTime });
    case "TOGGLE_INTEREST":
      return updateAnswers(state, {
        interests: toggleValue(state.answers.interests, action.interest),
      });
    case "SET_EXPERIENCE_STYLE":
      return updateAnswers(state, { experienceStyle: action.style });
    case "SET_PACE":
      return updateAnswers(state, { pace: action.pace });
    case "SET_WALKING":
      return updateAnswers(state, { walking: action.walking });
    case "SET_TRANSPORT":
      return updateAnswers(state, { transport: action.transport });
    case "TOGGLE_NEED":
      return updateAnswers(state, {
        needs: toggleNeed(state.answers.needs, action.need),
      });
    case "SET_BUDGET":
      return updateAnswers(state, { budget: action.budget });
    case "SET_CUSTOM_BUDGET":
      return updateAnswers(state, { customBudget: action.value });
    case "TOGGLE_FOOD":
      return updateAnswers(state, {
        foodPreferences: toggleFood(
          state.answers.foodPreferences,
          action.food,
        ),
      });
    case "SET_FOOD_NOTE":
      return updateAnswers(state, { foodNote: action.value });
    case "SET_START_POINT":
      return updateAnswers(state, { startPoint: action.startPoint });
    case "SET_CUSTOM_START":
      return updateAnswers(state, { customStart: action.value });
    case "SET_RETURN_TO_HOTEL":
      return updateAnswers(state, { returnToHotel: action.value });
    case "SET_EXPERIENCE_MODE":
      return updateAnswers(state, { experienceMode: action.experienceMode });
  }
}
