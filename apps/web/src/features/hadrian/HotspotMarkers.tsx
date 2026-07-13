"use client";

import { Html } from "@react-three/drei";
import { HADRIAN_STORIES, STORY_ORDER } from "./hadrian-stories";
import type { StoryKey, Vec3 } from "./hadrian-stories";

interface HotspotMarkersProps {
  positions: Partial<Record<StoryKey, Vec3>>;
  availableStories: readonly StoryKey[];
  selectedKey: StoryKey | null;
  visitedKeys: readonly StoryKey[];
  visible: boolean;
  onSelect: (key: StoryKey) => void;
}

export function HotspotMarkers({
  positions,
  availableStories,
  selectedKey,
  visitedKeys,
  visible,
  onSelect,
}: HotspotMarkersProps) {
  if (!visible) return null;

  return STORY_ORDER.map((key) => {
    const position = positions[key];
    if (!position || !availableStories.includes(key)) return null;

    const story = HADRIAN_STORIES[key];
    const state = selectedKey === key ? "active" : visitedKeys.includes(key) ? "visited" : "idle";

    return (
      <Html key={key} position={position} center distanceFactor={8} zIndexRange={[20, 0]}>
        <button
          type="button"
          className="hotspot-button"
          data-state={state}
          aria-label={`${story.index}. ${story.title}`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(key);
          }}
        >
          <span>{story.index}</span>
        </button>
      </Html>
    );
  });
}
