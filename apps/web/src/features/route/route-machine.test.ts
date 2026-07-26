import { describe, expect, it } from "vitest";
import {
  initialRouteState,
  routeExperienceReducer,
} from "./route-machine";

describe("sample route state machine", () => {
  it("starts at the first stop and records it as visited", () => {
    const started = routeExperienceReducer(initialRouteState, { type: "START" });

    expect(started).toEqual({
      phase: "explore",
      activeIndex: 0,
      visitedIndexes: [0],
      resetVersion: 0,
      remainingStopCount: 0,
    });
  });

  it("moves forward, backward, and directly between route stops", () => {
    const started = routeExperienceReducer(initialRouteState, { type: "START" });
    const second = routeExperienceReducer(started, { type: "NEXT", stopCount: 6 });
    const sixth = routeExperienceReducer(second, { type: "SELECT", index: 5 });
    const fifth = routeExperienceReducer(sixth, { type: "PREVIOUS" });

    expect(second.activeIndex).toBe(1);
    expect(sixth.activeIndex).toBe(5);
    expect(fifth.activeIndex).toBe(4);
    expect(fifth.visitedIndexes).toEqual([0, 1, 5, 4]);
  });

  it("completes at the final stop and can restart the journey", () => {
    const finalStop = {
      ...initialRouteState,
      phase: "explore" as const,
      activeIndex: 5,
      visitedIndexes: [0, 1, 2, 3, 4, 5],
    };
    const completed = routeExperienceReducer(finalStop, {
      type: "NEXT",
      stopCount: 6,
    });
    const restarted = routeExperienceReducer(completed, { type: "RESTART" });

    expect(completed.phase).toBe("complete");
    expect(restarted).toEqual({
      phase: "explore",
      activeIndex: 0,
      visitedIndexes: [0],
      resetVersion: 1,
      remainingStopCount: 0,
    });
  });

  it("keeps the route open and focuses the first missing stop before completion", () => {
    const incompleteFinalStop = {
      ...initialRouteState,
      phase: "explore" as const,
      activeIndex: 5,
      visitedIndexes: [0, 1, 3, 5],
    };

    const redirected = routeExperienceReducer(incompleteFinalStop, {
      type: "NEXT",
      stopCount: 6,
    });

    expect(redirected).toMatchObject({
      phase: "explore",
      activeIndex: 2,
      visitedIndexes: [0, 1, 3, 5, 2],
      remainingStopCount: 2,
    });
  });

  it("increments camera reset without losing route progress", () => {
    const state = {
      phase: "explore" as const,
      activeIndex: 4,
      visitedIndexes: [0, 1, 2, 3, 4],
      resetVersion: 4,
      remainingStopCount: 0,
    };

    expect(routeExperienceReducer(state, { type: "RESET_VIEW" })).toEqual({
      ...state,
      resetVersion: 5,
    });
  });
});
