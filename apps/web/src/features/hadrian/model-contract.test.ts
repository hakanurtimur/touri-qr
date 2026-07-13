import { Object3D, Scene } from "three";
import { describe, expect, it } from "vitest";
import { HADRIAN_STORIES, STORY_ORDER } from "./hadrian-stories";
import { resolveModelContract } from "./model-contract";

function completeScene() {
  const scene = new Scene();
  const root = new Object3D();
  root.name = "hadrian_gate_root";
  scene.add(root);
  for (const key of STORY_ORDER) {
    const story = HADRIAN_STORIES[key];
    for (const name of [story.hotspotNode, story.focusNode, ...story.meshNodes]) {
      if (!root.getObjectByName(name)) {
        const node = new Object3D();
        node.name = name;
        root.add(node);
      }
    }
  }
  return scene;
}

describe("Hadrian model contract", () => {
  it("resolves all five stories from named nodes", () => {
    const contract = resolveModelContract(completeScene());
    expect(contract.availableStories).toEqual(STORY_ORDER);
    expect(contract.diagnostics).toEqual([]);
    expect(Object.keys(contract.storyNodes)).toHaveLength(5);
  });

  it("disables only the story with a missing focus node", () => {
    const scene = completeScene();
    scene.getObjectByName("focus_towers")?.removeFromParent();
    const contract = resolveModelContract(scene);
    expect(contract.availableStories).not.toContain("towers");
    expect(contract.availableStories).toHaveLength(4);
    expect(contract.diagnostics).toContain("towers: missing focus_towers");
  });
});
