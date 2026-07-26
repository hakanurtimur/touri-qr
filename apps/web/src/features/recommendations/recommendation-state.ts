import type {
  StaticRecommendationId,
  StaticRouteRecommendation,
} from "./static-recommendations";

export interface RecommendationState {
  readonly pending: StaticRouteRecommendation | null;
  readonly handledIds: readonly StaticRecommendationId[];
  readonly accepted: readonly StaticRouteRecommendation[];
}

export type RecommendationAction =
  | {
      readonly type: "SHOW";
      readonly recommendation: StaticRouteRecommendation;
    }
  | { readonly type: "ACCEPT" }
  | { readonly type: "SKIP" }
  | { readonly type: "RESET" };

export const initialRecommendationState: RecommendationState = {
  pending: null,
  handledIds: [],
  accepted: [],
};

export function recommendationReducer(
  state: RecommendationState,
  action: RecommendationAction,
): RecommendationState {
  switch (action.type) {
    case "SHOW":
      return {
        ...state,
        pending: action.recommendation,
      };
    case "ACCEPT":
      if (!state.pending) {
        return state;
      }

      return {
        pending: null,
        handledIds: [...state.handledIds, state.pending.id],
        accepted: [...state.accepted, state.pending],
      };
    case "SKIP":
      if (!state.pending) {
        return state;
      }

      return {
        ...state,
        pending: null,
        handledIds: [...state.handledIds, state.pending.id],
      };
    case "RESET":
      return initialRecommendationState;
  }
}
