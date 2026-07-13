import { Object3D, Vector3 } from "three";
import { HADRIAN_STORIES, STORY_ORDER } from "./hadrian-stories";
import type { StoryKey, Vec3 } from "./hadrian-stories";

export interface ResolvedStoryNodes {
  hotspot: Vec3;
  focus: Vec3;
  meshes: Object3D[];
}

export interface ModelContract {
  root: Object3D | null;
  availableStories: StoryKey[];
  storyNodes: Partial<Record<StoryKey, ResolvedStoryNodes>>;
  diagnostics: string[];
}

function worldTuple(object: Object3D): Vec3 {
  const value = object.getWorldPosition(new Vector3());
  return [value.x, value.y, value.z];
}

export function resolveModelContract(scene: Object3D): ModelContract {
  scene.updateMatrixWorld(true);
  const root = scene.getObjectByName("hadrian_gate_root") ?? null;
  if (!root) {
    return {
      root: null,
      availableStories: [],
      storyNodes: {},
      diagnostics: ["model: missing hadrian_gate_root"],
    };
  }

  const diagnostics: string[] = [];
  const availableStories: StoryKey[] = [];
  const storyNodes: Partial<Record<StoryKey, ResolvedStoryNodes>> = {};

  for (const key of STORY_ORDER) {
    const story = HADRIAN_STORIES[key];
    const hotspot = root.getObjectByName(story.hotspotNode);
    const focus = root.getObjectByName(story.focusNode);
    const meshes = story.meshNodes
      .map((name) => root.getObjectByName(name))
      .filter((node): node is Object3D => Boolean(node));
    const missing = [
      !hotspot ? story.hotspotNode : null,
      !focus ? story.focusNode : null,
      ...story.meshNodes.filter((name) => !root.getObjectByName(name)),
    ].filter((name): name is string => Boolean(name));

    if (missing.length > 0 || !hotspot || !focus) {
      diagnostics.push(`${key}: missing ${missing.join(", ")}`);
      continue;
    }

    availableStories.push(key);
    storyNodes[key] = {
      hotspot: worldTuple(hotspot),
      focus: worldTuple(focus),
      meshes,
    };
  }

  return { root, availableStories, storyNodes, diagnostics };
}
