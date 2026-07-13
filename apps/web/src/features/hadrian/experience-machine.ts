import type { StoryKey } from "./hadrian-stories";

export type ExperiencePhase = "loading" | "intro" | "explore";

export interface ExperienceState {
  phase: ExperiencePhase;
  selectedKey: StoryKey | null;
  visitedKeys: StoryKey[];
  resetVersion: number;
}

export type ExperienceAction =
  | { type: "MODEL_READY" }
  | { type: "START_EXPLORING" }
  | { type: "SELECT_STORY"; key: StoryKey }
  | { type: "CLOSE_STORY" }
  | { type: "RESET_VIEW" };

export const initialExperienceState: ExperienceState = {
  phase: "loading",
  selectedKey: null,
  visitedKeys: [],
  resetVersion: 0,
};

export function experienceReducer(
  state: ExperienceState,
  action: ExperienceAction,
): ExperienceState {
  switch (action.type) {
    case "MODEL_READY":
      return state.phase === "loading" ? { ...state, phase: "intro" } : state;
    case "START_EXPLORING":
      return { ...state, phase: "explore" };
    case "SELECT_STORY":
      return {
        ...state,
        selectedKey: action.key,
        visitedKeys: state.visitedKeys.includes(action.key)
          ? state.visitedKeys
          : [...state.visitedKeys, action.key],
      };
    case "CLOSE_STORY":
      return { ...state, selectedKey: null };
    case "RESET_VIEW":
      return { ...state, selectedKey: null, resetVersion: state.resetVersion + 1 };
  }
}
