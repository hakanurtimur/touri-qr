import { describe, expect, it } from "vitest";
import { HADRIAN_STORIES, STORY_ORDER } from "./hadrian-stories";

describe("Hadrian story contract", () => {
  it("defines the five approved stories in presentation order", () => {
    expect(STORY_ORDER).toEqual([
      "triple_arches",
      "columns",
      "upper_structure",
      "city_threshold",
      "towers",
    ]);
    expect(Object.keys(HADRIAN_STORIES)).toHaveLength(5);
  });

  it("uses unique hotspot and focus nodes and maps every story to meshes", () => {
    const stories = STORY_ORDER.map((key) => HADRIAN_STORIES[key]);
    expect(new Set(stories.map((story) => story.hotspotNode)).size).toBe(5);
    expect(new Set(stories.map((story) => story.focusNode)).size).toBe(5);
    expect(stories.every((story) => story.meshNodes.length > 0)).toBe(true);
    expect(stories.every((story) => story.body.length >= 2)).toBe(true);
  });
});
