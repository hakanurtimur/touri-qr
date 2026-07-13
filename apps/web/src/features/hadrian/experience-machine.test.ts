import { describe, expect, it } from "vitest";
import { experienceReducer, initialExperienceState } from "./experience-machine";

describe("Hadrian experience reducer", () => {
  it("moves from loading to intro to exploration", () => {
    const intro = experienceReducer(initialExperienceState, { type: "MODEL_READY" });
    const explore = experienceReducer(intro, { type: "START_EXPLORING" });
    expect(intro.phase).toBe("intro");
    expect(explore.phase).toBe("explore");
  });

  it("selects and records a story only once", () => {
    const exploring = { ...initialExperienceState, phase: "explore" as const };
    const selected = experienceReducer(exploring, { type: "SELECT_STORY", key: "columns" });
    const selectedAgain = experienceReducer(selected, { type: "SELECT_STORY", key: "columns" });
    expect(selected.selectedKey).toBe("columns");
    expect(selectedAgain.visitedKeys).toEqual(["columns"]);
  });

  it("closes a story and resets the camera without erasing progress", () => {
    const selected = {
      phase: "explore" as const,
      selectedKey: "towers" as const,
      visitedKeys: ["towers" as const],
      resetVersion: 0,
    };
    expect(experienceReducer(selected, { type: "CLOSE_STORY" }).selectedKey).toBeNull();
    expect(experienceReducer(selected, { type: "RESET_VIEW" })).toEqual({
      ...selected,
      selectedKey: null,
      resetVersion: 1,
    });
  });
});
