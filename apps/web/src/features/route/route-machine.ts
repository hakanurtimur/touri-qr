export type RouteExperiencePhase = "intro" | "explore" | "complete";

export interface RouteExperienceState {
  readonly phase: RouteExperiencePhase;
  readonly activeIndex: number;
  readonly visitedIndexes: readonly number[];
  readonly resetVersion: number;
  readonly remainingStopCount: number;
}

export type RouteExperienceAction =
  | { readonly type: "START" }
  | { readonly type: "NEXT"; readonly stopCount: number }
  | { readonly type: "PREVIOUS" }
  | { readonly type: "SELECT"; readonly index: number }
  | { readonly type: "RESTART" }
  | { readonly type: "RESET_VIEW" };

export const initialRouteState: RouteExperienceState = {
  phase: "intro",
  activeIndex: 0,
  visitedIndexes: [],
  resetVersion: 0,
  remainingStopCount: 0,
};

function visit(indexes: readonly number[], index: number) {
  return indexes.includes(index) ? indexes : [...indexes, index];
}

export function routeExperienceReducer(
  state: RouteExperienceState,
  action: RouteExperienceAction,
): RouteExperienceState {
  switch (action.type) {
    case "START":
      return {
        ...state,
        phase: "explore",
        activeIndex: 0,
        visitedIndexes: [0],
        remainingStopCount: 0,
      };
    case "NEXT": {
      if (state.activeIndex >= action.stopCount - 1) {
        const missingIndexes = Array.from(
          { length: action.stopCount },
          (_, index) => index,
        ).filter((index) => !state.visitedIndexes.includes(index));

        if (missingIndexes.length > 0) {
          const firstMissingIndex = missingIndexes[0];

          return {
            ...state,
            phase: "explore",
            activeIndex: firstMissingIndex,
            visitedIndexes: visit(state.visitedIndexes, firstMissingIndex),
            remainingStopCount: missingIndexes.length,
          };
        }

        return { ...state, phase: "complete", remainingStopCount: 0 };
      }

      const nextIndex = state.activeIndex + 1;
      return {
        ...state,
        phase: "explore",
        activeIndex: nextIndex,
        visitedIndexes: visit(state.visitedIndexes, nextIndex),
        remainingStopCount: 0,
      };
    }
    case "PREVIOUS": {
      const previousIndex = Math.max(0, state.activeIndex - 1);
      return {
        ...state,
        phase: "explore",
        activeIndex: previousIndex,
        visitedIndexes: visit(state.visitedIndexes, previousIndex),
        remainingStopCount: 0,
      };
    }
    case "SELECT":
      return {
        ...state,
        phase: "explore",
        activeIndex: Math.max(0, action.index),
        visitedIndexes: visit(state.visitedIndexes, Math.max(0, action.index)),
        remainingStopCount: 0,
      };
    case "RESTART":
      return {
        phase: "explore",
        activeIndex: 0,
        visitedIndexes: [0],
        resetVersion: state.resetVersion + 1,
        remainingStopCount: 0,
      };
    case "RESET_VIEW":
      return { ...state, resetVersion: state.resetVersion + 1 };
  }
}
