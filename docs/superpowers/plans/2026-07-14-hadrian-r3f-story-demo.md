# Hadrian Gate R3F Story Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first Next.js prototype that loads the finished Hadrian Gate GLB, opens with a short guided introduction, and supports five free-exploration story hotspots with camera focus and Turkish story cards.

**Architecture:** A standalone App Router application lives at `apps/web`. React DOM owns the responsive shell and accessible story UI; React Three Fiber owns the WebGL canvas, GLB model, hotspot world anchors, material highlighting, and camera controls. A typed story map and a pure GLB contract resolver keep narrative content independent from Three.js implementation details.

**Tech Stack:** Node.js 22.11+, pnpm, Next.js latest App Router, React 19, TypeScript, Three.js, `@react-three/fiber` 9, `@react-three/drei`, Vitest, Node built-ins, and local browser smoke checks.

## Global Constraints

- Work in `/Users/admin/Documents/touriQR-ai/.worktrees/3d-gen-prompts`; do not implement on `master`.
- App location is exactly `apps/web`; the GLB public URL is exactly `/models/hadrian-gate.glb`.
- Source GLB is `/Users/admin/Documents/Blender-MCP-Workbench/exports/hadrian-gate.glb`; copy it without modifying the binary.
- The experience is mobile-first responsive, Turkish-only, one landmark, and text-only.
- The flow is guided introduction followed by free exploration of exactly five hotspots.
- Preserve the GLB's meter scale and identity root rotation; never rotate the root for Three.js.
- Use the existing five `hotspot_*` Empty nodes and five `focus_*` Empty nodes; do not invent world positions when a required focus is missing.
- Keep story UI, loading UI, errors, buttons, and hotspot visuals in React/HTML rather than baking them into the GLB.
- Use CameraControls for smooth focus transitions and bounded user orbit.
- Cap Canvas DPR at `[1, 1.5]`, omit postprocessing and full-model realtime shadows, and use one restrained contact shadow.
- A missing story node disables only that hotspot and emits one structured diagnostic; the rest of the model remains usable.
- All hotspot buttons have semantic labels, visible keyboard focus, and at least a 44 px touch target.
- Respect `prefers-reduced-motion` by disabling animated camera transitions.
- The current GLB contract is 1 root, 10 meshes, 5 hotspots, 5 focus nodes, 3 materials, 0 animations, 0 cameras, and an approximate 13.8 m × 8 m × 4.8 m bounding box.

---

## File map

```text
apps/web/package.json
apps/web/next.config.ts
apps/web/vitest.config.ts
apps/web/scripts/check-hadrian-glb.mjs
apps/web/public/models/hadrian-gate.glb
apps/web/src/app/layout.tsx
apps/web/src/app/page.tsx
apps/web/src/app/globals.css
apps/web/src/features/hadrian/hadrian-stories.ts
apps/web/src/features/hadrian/hadrian-stories.test.ts
apps/web/src/features/hadrian/experience-machine.ts
apps/web/src/features/hadrian/experience-machine.test.ts
apps/web/src/features/hadrian/model-contract.ts
apps/web/src/features/hadrian/model-contract.test.ts
apps/web/src/features/hadrian/HadrianExperienceClient.tsx
apps/web/src/features/hadrian/HadrianExperience.tsx
apps/web/src/features/hadrian/HadrianScene.tsx
apps/web/src/features/hadrian/HadrianModel.tsx
apps/web/src/features/hadrian/CameraRig.tsx
apps/web/src/features/hadrian/HotspotMarkers.tsx
apps/web/src/features/hadrian/IntroCard.tsx
apps/web/src/features/hadrian/StorySheet.tsx
apps/web/src/features/hadrian/StorySheet.test.tsx
apps/web/src/features/hadrian/SceneErrorBoundary.tsx
apps/web/README.md
```

---

### Task 1: Scaffold the Next.js app and lock the GLB contract

**Files:**
- Create through scaffold: `apps/web/package.json`, `apps/web/tsconfig.json`, `apps/web/eslint.config.mjs`, `apps/web/next-env.d.ts`
- Create: `apps/web/next.config.ts`
- Create: `apps/web/scripts/check-hadrian-glb.mjs`
- Copy: `/Users/admin/Documents/Blender-MCP-Workbench/exports/hadrian-gate.glb` to `apps/web/public/models/hadrian-gate.glb`

**Interfaces:**
- Produces: `pnpm test`, `pnpm check:glb`, and a public `/models/hadrian-gate.glb` asset.
- Produces: a build configuration that transpiles `three` add-ons in Next.js.
- Consumed by: all later tasks.

- [ ] **Step 1: Scaffold the application and install exact dependency families**

Run from the repository root:

```bash
pnpm create next-app@latest apps/web --ts --eslint --app --src-dir --no-tailwind --import-alias "@/*" --use-pnpm --yes
cd apps/web
pnpm add three @react-three/fiber@^9 @react-three/drei
pnpm add -D @types/three vitest
pnpm pkg set scripts.test="vitest run" scripts.check:glb="node scripts/check-hadrian-glb.mjs"
```

Expected: `apps/web/package.json` declares Next, React, Three, Fiber 9, Drei, TypeScript, ESLint, and Vitest. Node 22.11 satisfies Next.js's Node 20.9 minimum.

- [ ] **Step 2: Configure Three.js transpilation**

Replace `apps/web/next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
};

export default nextConfig;
```

- [ ] **Step 3: Write the GLB contract checker before copying the asset**

Create `apps/web/scripts/check-hadrian-glb.mjs`:

```js
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const expectedNodes = [
  "hadrian_gate_root",
  "mesh_arch_center",
  "mesh_arch_left",
  "mesh_arch_right",
  "mesh_columns_back",
  "mesh_columns_front",
  "mesh_gate_body",
  "mesh_stone_path",
  "mesh_tower_left",
  "mesh_tower_right",
  "mesh_upper_structure",
  "hotspot_city_threshold",
  "hotspot_columns",
  "hotspot_towers",
  "hotspot_triple_arches",
  "hotspot_upper_structure",
  "focus_city_threshold",
  "focus_columns",
  "focus_towers",
  "focus_triple_arches",
  "focus_upper_structure",
];

function readGlbJson(filePath) {
  const buffer = readFileSync(filePath);
  assert.equal(buffer.toString("utf8", 0, 4), "glTF", "GLB magic must be glTF");
  assert.equal(buffer.readUInt32LE(4), 2, "GLB version must be 2");
  const totalLength = buffer.readUInt32LE(8);
  assert.equal(totalLength, buffer.length, "GLB header length must match file size");

  let offset = 12;
  while (offset < totalLength) {
    const chunkLength = buffer.readUInt32LE(offset);
    const chunkType = buffer.readUInt32LE(offset + 4);
    if (chunkType === 0x4e4f534a) {
      const jsonText = buffer
        .toString("utf8", offset + 8, offset + 8 + chunkLength)
        .replace(/\u0000+$/, "");
      return JSON.parse(jsonText);
    }
    offset += 8 + chunkLength;
  }
  throw new Error("GLB JSON chunk not found");
}

const assetPath = resolve("public/models/hadrian-gate.glb");
const gltf = readGlbJson(assetPath);
const nodeNames = new Set((gltf.nodes ?? []).map((node) => node.name));

for (const name of expectedNodes) {
  assert(nodeNames.has(name), `Missing required node: ${name}`);
}

assert.equal(gltf.nodes.length, 21, "Expected 21 named nodes");
assert.equal(gltf.meshes.length, 10, "Expected 10 meshes");
assert.equal(gltf.materials.length, 3, "Expected 3 materials");
assert.equal((gltf.animations ?? []).length, 0, "Expected no GLB animations");
assert.equal((gltf.cameras ?? []).length, 0, "Expected no GLB cameras");
console.log("PASS hadrian-gate.glb: 21 nodes, 10 meshes, 3 materials, 0 animations, 0 cameras");
```

- [ ] **Step 4: Run the checker and observe the missing-asset failure**

Run:

```bash
cd apps/web
pnpm check:glb
```

Expected: FAIL with `ENOENT` for `public/models/hadrian-gate.glb`.

- [ ] **Step 5: Copy the immutable GLB and rerun the contract check**

Run:

```bash
mkdir -p apps/web/public/models
cp /Users/admin/Documents/Blender-MCP-Workbench/exports/hadrian-gate.glb apps/web/public/models/hadrian-gate.glb
cd apps/web
pnpm check:glb
```

Expected: `PASS hadrian-gate.glb: 21 nodes, 10 meshes, 3 materials, 0 animations, 0 cameras`.

- [ ] **Step 6: Commit the scaffold and asset contract**

```bash
git add apps/web
git commit -m "chore: scaffold Hadrian R3F demo"
```

---

### Task 2: Define and test the five-story narrative contract

**Files:**
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/src/features/hadrian/hadrian-stories.test.ts`
- Create: `apps/web/src/features/hadrian/hadrian-stories.ts`

**Interfaces:**
- Produces: `StoryKey`, `Vec3`, `HadrianStory`, `HADRIAN_STORIES`, `STORY_ORDER`, `DEFAULT_CAMERA_POSITION`, and `DEFAULT_CAMERA_TARGET`.
- Consumed by: state machine, model resolver, markers, camera rig, and story UI.

- [ ] **Step 1: Configure Vitest and write the failing story-contract test**

Create `apps/web/vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
```

Create `apps/web/src/features/hadrian/hadrian-stories.test.ts`:

```ts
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
```

- [ ] **Step 2: Run the test and verify it fails because the module is missing**

```bash
cd apps/web
pnpm test -- src/features/hadrian/hadrian-stories.test.ts
```

Expected: FAIL with `Cannot find module './hadrian-stories'`.

- [ ] **Step 3: Implement the typed narrative map**

Create `apps/web/src/features/hadrian/hadrian-stories.ts`:

```ts
export type StoryKey =
  | "triple_arches"
  | "columns"
  | "upper_structure"
  | "city_threshold"
  | "towers";

export type Vec3 = readonly [number, number, number];

export interface HadrianStory {
  key: StoryKey;
  index: number;
  title: string;
  eyebrow: string;
  body: readonly [string, string];
  hotspotNode: `hotspot_${StoryKey}`;
  focusNode: `focus_${StoryKey}`;
  meshNodes: readonly string[];
  cameraOffset: Vec3;
}

export const STORY_ORDER: readonly StoryKey[] = [
  "triple_arches",
  "columns",
  "upper_structure",
  "city_threshold",
  "towers",
];

export const HADRIAN_STORIES: Readonly<Record<StoryKey, HadrianStory>> = {
  triple_arches: {
    key: "triple_arches",
    index: 1,
    title: "Üç kemerin ritmi",
    eyebrow: "Anıtsal giriş",
    body: [
      "Üç açıklık, kapının anıtsal ritmini kurar ve yapıyı tek bakışta okunur hâle getirir.",
      "MS 130'da Hadrianus'un ziyareti için yapılan bu düzen, kente giren yolcuyu törensel bir cepheyle karşılardı.",
    ],
    hotspotNode: "hotspot_triple_arches",
    focusNode: "focus_triple_arches",
    meshNodes: ["mesh_arch_left", "mesh_arch_center", "mesh_arch_right"],
    cameraOffset: [0, 1.2, 11],
  },
  columns: {
    key: "columns",
    index: 2,
    title: "Sütunların derinliği",
    eyebrow: "Törensel cephe",
    body: [
      "Ön ve arka sütun sıraları cepheye dikey ölçek, tekrar ve güçlü bir derinlik kazandırır.",
      "Hafif çaprazdan baktığında sütunların üst üste binmeden kemerleri nasıl çerçevelediğini daha net görürsün.",
    ],
    hotspotNode: "hotspot_columns",
    focusNode: "focus_columns",
    meshNodes: ["mesh_columns_front", "mesh_columns_back"],
    cameraOffset: [-7.5, 2.8, 9.5],
  },
  upper_structure: {
    key: "upper_structure",
    index: 3,
    title: "Tek cephede birleşen taş",
    eyebrow: "Üst yapı",
    body: [
      "Kemerlerin üzerindeki yatay taş kütle, üç ayrı açıklığı tek bir törensel cephede birleştirir.",
      "Korniş ve bezeme bantları, aşağıdaki güçlü düşey ritmi dengeler.",
    ],
    hotspotNode: "hotspot_upper_structure",
    focusNode: "focus_upper_structure",
    meshNodes: ["mesh_upper_structure"],
    cameraOffset: [0, 2.5, 10.5],
  },
  city_threshold: {
    key: "city_threshold",
    index: 4,
    title: "Attaleia'ya eşik",
    eyebrow: "Geçiş anı",
    body: [
      "Burası yalnızca bir kapı değil; modern Antalya'dan eski Attaleia'nın atmosferine geçiş anıdır.",
      "Merkez kemerin altından ilerlerken antik kentin Perge, Aspendos ve Side yönlerine açılan yollarını düşün.",
    ],
    hotspotNode: "hotspot_city_threshold",
    focusNode: "focus_city_threshold",
    meshNodes: ["mesh_stone_path", "mesh_gate_body"],
    cameraOffset: [0, 1.15, 8.5],
  },
  towers: {
    key: "towers",
    index: 5,
    title: "Kapıyı çerçeveleyen kuleler",
    eyebrow: "Savunma katmanı",
    body: [
      "İki yan kule, Roma kapısının günümüze kalan silüetini güçlü biçimde çerçeveler.",
      "Kapının daha sonra savunma duvarlarının arasında kalması, yapıya törensel girişten farklı bir tarih katmanı ekledi.",
    ],
    hotspotNode: "hotspot_towers",
    focusNode: "focus_towers",
    meshNodes: ["mesh_tower_left", "mesh_tower_right"],
    cameraOffset: [9, 3.5, 9],
  },
};

export const DEFAULT_CAMERA_POSITION: Vec3 = [14, 9, 18];
export const DEFAULT_CAMERA_TARGET: Vec3 = [0, 3.6, 0];
```

- [ ] **Step 4: Run the focused test**

```bash
cd apps/web
pnpm test -- src/features/hadrian/hadrian-stories.test.ts
```

Expected: 2 tests PASS.

- [ ] **Step 5: Commit the story contract**

```bash
git add apps/web/vitest.config.ts apps/web/src/features/hadrian/hadrian-stories.ts apps/web/src/features/hadrian/hadrian-stories.test.ts
git commit -m "feat: define Hadrian story contract"
```

---

### Task 3: Implement and test the experience state machine

**Files:**
- Create: `apps/web/src/features/hadrian/experience-machine.test.ts`
- Create: `apps/web/src/features/hadrian/experience-machine.ts`

**Interfaces:**
- Consumes: `StoryKey`.
- Produces: `ExperienceState`, `ExperienceAction`, `initialExperienceState`, and `experienceReducer`.
- Consumed by: `HadrianExperience`.

- [ ] **Step 1: Write the failing reducer tests**

Create `apps/web/src/features/hadrian/experience-machine.test.ts`:

```ts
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
```

- [ ] **Step 2: Run the tests and verify the missing-module failure**

```bash
cd apps/web
pnpm test -- src/features/hadrian/experience-machine.test.ts
```

Expected: FAIL with `Cannot find module './experience-machine'`.

- [ ] **Step 3: Implement the reducer**

Create `apps/web/src/features/hadrian/experience-machine.ts`:

```ts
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
```

- [ ] **Step 4: Run all unit tests**

```bash
cd apps/web
pnpm test
```

Expected: 5 tests PASS.

- [ ] **Step 5: Commit the state machine**

```bash
git add apps/web/src/features/hadrian/experience-machine.ts apps/web/src/features/hadrian/experience-machine.test.ts
git commit -m "feat: add Hadrian experience state machine"
```

---

### Task 4: Resolve the GLB contract and build the R3F scene

**Files:**
- Create: `apps/web/src/features/hadrian/model-contract.test.ts`
- Create: `apps/web/src/features/hadrian/model-contract.ts`
- Create: `apps/web/src/features/hadrian/HotspotMarkers.tsx`
- Create: `apps/web/src/features/hadrian/CameraRig.tsx`
- Create: `apps/web/src/features/hadrian/HadrianModel.tsx`
- Create: `apps/web/src/features/hadrian/HadrianScene.tsx`

**Interfaces:**
- Consumes: story map, selected key, reset version, and hotspot callbacks.
- Produces: `resolveModelContract(root)`, `ModelContract`, `HadrianScene`, and model-ready callbacks.
- `HadrianScene.onReady(availableStories)` emits the subset with complete hotspot/focus/mesh nodes.

- [ ] **Step 1: Write failing tests for exact-node resolution and graceful degradation**

Create `apps/web/src/features/hadrian/model-contract.test.ts`:

```ts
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
```

- [ ] **Step 2: Run the focused test and verify the missing-module failure**

```bash
cd apps/web
pnpm test -- src/features/hadrian/model-contract.test.ts
```

Expected: FAIL with `Cannot find module './model-contract'`.

- [ ] **Step 3: Implement the pure model resolver**

Create `apps/web/src/features/hadrian/model-contract.ts`:

```ts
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
```

- [ ] **Step 4: Run the resolver tests**

```bash
cd apps/web
pnpm test -- src/features/hadrian/model-contract.test.ts
```

Expected: 2 tests PASS.

- [ ] **Step 5: Implement accessible world-space hotspot markers**

Create `apps/web/src/features/hadrian/HotspotMarkers.tsx`:

```tsx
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
```

- [ ] **Step 6: Implement camera choreography**

Create `apps/web/src/features/hadrian/CameraRig.tsx`:

```tsx
"use client";

import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { useEffect, useRef } from "react";
import {
  DEFAULT_CAMERA_POSITION,
  DEFAULT_CAMERA_TARGET,
  HADRIAN_STORIES,
} from "./hadrian-stories";
import type { StoryKey, Vec3 } from "./hadrian-stories";

interface CameraRigProps {
  selectedKey: StoryKey | null;
  focusTargets: Partial<Record<StoryKey, Vec3>>;
  resetVersion: number;
  reducedMotion: boolean;
}

export function CameraRig({
  selectedKey,
  focusTargets,
  resetVersion,
  reducedMotion,
}: CameraRigProps) {
  const controls = useRef<CameraControlsImpl>(null);

  useEffect(() => {
    const instance = controls.current;
    if (!instance) return;
    if (!selectedKey || !focusTargets[selectedKey]) {
      void instance.setLookAt(
        ...DEFAULT_CAMERA_POSITION,
        ...DEFAULT_CAMERA_TARGET,
        !reducedMotion,
      );
      return;
    }
    const target = focusTargets[selectedKey];
    const offset = HADRIAN_STORIES[selectedKey].cameraOffset;
    void instance.setLookAt(
      target[0] + offset[0],
      target[1] + offset[1],
      target[2] + offset[2],
      target[0],
      target[1],
      target[2],
      !reducedMotion,
    );
  }, [focusTargets, reducedMotion, resetVersion, selectedKey]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={7}
      maxDistance={30}
      minPolarAngle={Math.PI * 0.12}
      maxPolarAngle={Math.PI * 0.48}
      truckSpeed={0}
      smoothTime={0.7}
    />
  );
}
```

- [ ] **Step 7: Implement the cloned GLB, contract diagnostics, and mesh highlighting**

Create `apps/web/src/features/hadrian/HadrianModel.tsx`:

```tsx
"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { Color, Material, Mesh, MeshStandardMaterial, Object3D } from "three";
import type { StoryKey, Vec3 } from "./hadrian-stories";
import { resolveModelContract } from "./model-contract";
import { HotspotMarkers } from "./HotspotMarkers";

export interface ModelReadyPayload {
  availableStories: StoryKey[];
  focusTargets: Partial<Record<StoryKey, Vec3>>;
}

interface HadrianModelProps {
  selectedKey: StoryKey | null;
  visitedKeys: readonly StoryKey[];
  showHotspots: boolean;
  onSelect: (key: StoryKey) => void;
  onReady: (payload: ModelReadyPayload) => void;
}

function cloneMaterial(material: Material) {
  const clone = material.clone();
  if (clone instanceof MeshStandardMaterial) {
    clone.userData.baseEmissive = clone.emissive.getHex();
    clone.userData.baseEmissiveIntensity = clone.emissiveIntensity;
  }
  return clone;
}

function cloneScene(scene: Object3D) {
  const clone = scene.clone(true);
  clone.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.material = Array.isArray(object.material)
      ? object.material.map(cloneMaterial)
      : cloneMaterial(object.material);
  });
  return clone;
}

function setHighlighted(object: Object3D, highlighted: boolean) {
  object.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const material of materials) {
      if (!(material instanceof MeshStandardMaterial)) continue;
      material.emissive.setHex(
        highlighted ? new Color("#67e8f9").getHex() : material.userData.baseEmissive,
      );
      material.emissiveIntensity = highlighted
        ? 0.22
        : material.userData.baseEmissiveIntensity;
    }
  });
}

export function HadrianModel({
  selectedKey,
  visitedKeys,
  showHotspots,
  onSelect,
  onReady,
}: HadrianModelProps) {
  const gltf = useGLTF("/models/hadrian-gate.glb");
  const model = useMemo(() => cloneScene(gltf.scene), [gltf.scene]);
  const contract = useMemo(() => resolveModelContract(model), [model]);

  useEffect(() => {
    if (contract.diagnostics.length > 0) {
      console.warn("[hadrian-model-contract]", contract.diagnostics);
    }
    const focusTargets: Partial<Record<StoryKey, Vec3>> = {};
    for (const key of contract.availableStories) {
      focusTargets[key] = contract.storyNodes[key]?.focus;
    }
    onReady({ availableStories: contract.availableStories, focusTargets });
  }, [contract, onReady]);

  useEffect(() => {
    for (const key of contract.availableStories) {
      const active = key === selectedKey;
      for (const object of contract.storyNodes[key]?.meshes ?? []) {
        setHighlighted(object, active);
      }
    }
  }, [contract, selectedKey]);

  const hotspotPositions: Partial<Record<StoryKey, Vec3>> = {};
  for (const key of contract.availableStories) {
    hotspotPositions[key] = contract.storyNodes[key]?.hotspot;
  }

  return (
    <group>
      <primitive object={model} />
      <HotspotMarkers
        positions={hotspotPositions}
        availableStories={contract.availableStories}
        selectedKey={selectedKey}
        visitedKeys={visitedKeys}
        visible={showHotspots}
        onSelect={onSelect}
      />
    </group>
  );
}

useGLTF.preload("/models/hadrian-gate.glb");
```

- [ ] **Step 8: Compose the Canvas scene**

Create `apps/web/src/features/hadrian/HadrianScene.tsx`:

```tsx
"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useState } from "react";
import type { StoryKey, Vec3 } from "./hadrian-stories";
import { DEFAULT_CAMERA_POSITION } from "./hadrian-stories";
import { CameraRig } from "./CameraRig";
import { HadrianModel } from "./HadrianModel";
import type { ModelReadyPayload } from "./HadrianModel";

interface HadrianSceneProps {
  selectedKey: StoryKey | null;
  visitedKeys: readonly StoryKey[];
  showHotspots: boolean;
  resetVersion: number;
  reducedMotion: boolean;
  onSelect: (key: StoryKey) => void;
  onDeselect: () => void;
  onReady: (availableStories: StoryKey[]) => void;
}

export function HadrianScene(props: HadrianSceneProps) {
  const [focusTargets, setFocusTargets] = useState<Partial<Record<StoryKey, Vec3>>>({});
  const handleReady = useCallback(
    ({ availableStories, focusTargets: targets }: ModelReadyPayload) => {
      setFocusTargets(targets);
      props.onReady(availableStories);
    },
    [props.onReady],
  );

  return (
    <Canvas
      className="hadrian-canvas"
      camera={{ position: [...DEFAULT_CAMERA_POSITION], fov: 42, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={props.onDeselect}
      fallback={<div className="scene-fallback">WebGL bu cihazda kullanılamıyor.</div>}
    >
      <color attach="background" args={["#0b1018"]} />
      <hemisphereLight args={["#dceeff", "#221b17", 1.35]} />
      <directionalLight position={[8, 12, 10]} intensity={2.2} color="#fff1d6" />
      <Suspense fallback={null}>
        <HadrianModel
          selectedKey={props.selectedKey}
          visitedKeys={props.visitedKeys}
          showHotspots={props.showHotspots}
          onSelect={props.onSelect}
          onReady={handleReady}
        />
      </Suspense>
      <ContactShadows
        position={[0, -0.03, 0]}
        scale={25}
        opacity={0.28}
        blur={2.5}
        far={18}
        resolution={512}
      />
      <CameraRig
        selectedKey={props.selectedKey}
        focusTargets={focusTargets}
        resetVersion={props.resetVersion}
        reducedMotion={props.reducedMotion}
      />
    </Canvas>
  );
}
```

- [ ] **Step 9: Run unit tests and TypeScript**

```bash
cd apps/web
pnpm test
pnpm exec tsc --noEmit
```

Expected: 7 tests PASS and TypeScript exits 0.

- [ ] **Step 10: Commit the R3F scene**

```bash
git add apps/web/src/features/hadrian/model-contract.ts apps/web/src/features/hadrian/model-contract.test.ts apps/web/src/features/hadrian/HotspotMarkers.tsx apps/web/src/features/hadrian/CameraRig.tsx apps/web/src/features/hadrian/HadrianModel.tsx apps/web/src/features/hadrian/HadrianScene.tsx
git commit -m "feat: render interactive Hadrian GLB scene"
```

---

### Task 5: Build the responsive narrative UI and error boundary

**Files:**
- Create: `apps/web/src/features/hadrian/StorySheet.test.tsx`
- Create: `apps/web/src/features/hadrian/IntroCard.tsx`
- Create: `apps/web/src/features/hadrian/StorySheet.tsx`
- Create: `apps/web/src/features/hadrian/SceneErrorBoundary.tsx`
- Create: `apps/web/src/features/hadrian/HadrianExperience.tsx`
- Create: `apps/web/src/features/hadrian/HadrianExperienceClient.tsx`
- Replace scaffold content: `apps/web/src/app/layout.tsx`
- Replace scaffold content: `apps/web/src/app/page.tsx`
- Replace scaffold content: `apps/web/src/app/globals.css`

**Interfaces:**
- Consumes: story data, reducer, and `HadrianScene` callbacks.
- Produces: the user-visible `/` experience with intro, free exploration, loading, retry, progress, and story sheet.

- [ ] **Step 1: Write the failing server-render test for story-card semantics**

Create `apps/web/src/features/hadrian/StorySheet.test.tsx`:

```tsx
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HADRIAN_STORIES } from "./hadrian-stories";
import { StorySheet } from "./StorySheet";

describe("StorySheet", () => {
  it("renders the selected story, progress, and accessible actions", () => {
    const html = renderToStaticMarkup(
      <StorySheet
        story={HADRIAN_STORIES.city_threshold}
        visitedCount={2}
        onClose={() => undefined}
        onReset={() => undefined}
      />,
    );
    expect(html).toContain("Attaleia&#x27;ya eşik");
    expect(html).toContain("2/5 keşfedildi");
    expect(html).toContain("aria-label=\"Hikâye kartını kapat\"");
    expect(html).toContain("Görünümü sıfırla");
  });
});
```

- [ ] **Step 2: Run the focused test and verify the missing-component failure**

```bash
cd apps/web
pnpm test -- src/features/hadrian/StorySheet.test.tsx
```

Expected: FAIL with `Cannot find module './StorySheet'`.

- [ ] **Step 3: Implement the intro and story cards**

Create `apps/web/src/features/hadrian/IntroCard.tsx`:

```tsx
interface IntroCardProps {
  onStart: () => void;
}

export function IntroCard({ onStart }: IntroCardProps) {
  return (
    <section className="intro-card" aria-labelledby="intro-title">
      <p className="eyebrow">Antalya · MS 130</p>
      <h1 id="intro-title">Bir kapıdan fazlası</h1>
      <p>
        Hadrian Kapısı, İmparator Hadrianus&apos;un Attaleia ziyaretine yapılan anıtsal bir Roma girişiydi.
        Şimdi modern Antalya&apos;dan eski kentin atmosferine adım at ve beş ayrıntıyı keşfet.
      </p>
      <button type="button" className="primary-action" onClick={onStart}>
        Keşfet
      </button>
    </section>
  );
}
```

Create `apps/web/src/features/hadrian/StorySheet.tsx`:

```tsx
import type { HadrianStory } from "./hadrian-stories";

interface StorySheetProps {
  story: HadrianStory;
  visitedCount: number;
  onClose: () => void;
  onReset: () => void;
}

export function StorySheet({ story, visitedCount, onClose, onReset }: StorySheetProps) {
  return (
    <aside className="story-sheet" aria-live="polite" aria-labelledby="story-title">
      <div className="story-sheet__header">
        <div>
          <p className="eyebrow">{story.eyebrow}</p>
          <p className="story-progress">{visitedCount}/5 keşfedildi</p>
        </div>
        <button type="button" className="icon-action" aria-label="Hikâye kartını kapat" onClick={onClose}>
          ×
        </button>
      </div>
      <h2 id="story-title">{story.title}</h2>
      {story.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <button type="button" className="text-action" onClick={onReset}>
        Görünümü sıfırla
      </button>
    </aside>
  );
}
```

- [ ] **Step 4: Run the story-card test**

```bash
cd apps/web
pnpm test -- src/features/hadrian/StorySheet.test.tsx
```

Expected: 1 test PASS.

- [ ] **Step 5: Implement the resettable scene error boundary**

Create `apps/web/src/features/hadrian/SceneErrorBoundary.tsx`:

```tsx
"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface SceneErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface SceneErrorBoundaryState {
  failed: boolean;
}

export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[hadrian-scene]", error, info.componentStack);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
```

- [ ] **Step 6: Compose experience state, loading, retry, and scene callbacks**

Create `apps/web/src/features/hadrian/HadrianExperience.tsx`:

```tsx
"use client";

import { useProgress } from "@react-three/drei";
import { useCallback, useEffect, useReducer, useState } from "react";
import { experienceReducer, initialExperienceState } from "./experience-machine";
import { HADRIAN_STORIES } from "./hadrian-stories";
import type { StoryKey } from "./hadrian-stories";
import { HadrianScene } from "./HadrianScene";
import { IntroCard } from "./IntroCard";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { StorySheet } from "./StorySheet";

export default function HadrianExperience() {
  const [state, dispatch] = useReducer(experienceReducer, initialExperienceState);
  const [availableStories, setAvailableStories] = useState<StoryKey[]>([]);
  const [sceneVersion, setSceneVersion] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { progress } = useProgress();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const handleReady = useCallback((stories: StoryKey[]) => {
    setAvailableStories(stories);
    dispatch({ type: "MODEL_READY" });
  }, []);

  const activeStory = state.selectedKey ? HADRIAN_STORIES[state.selectedKey] : null;

  return (
    <main className="experience-shell">
      <header className="experience-header">
        <div>
          <p className="brand">TouriQR</p>
          <p className="location-label">Hadrian Kapısı · Kaleiçi</p>
        </div>
        <div className="header-actions">
          <span>{state.visitedKeys.length}/5</span>
          <button type="button" className="text-action" onClick={() => dispatch({ type: "RESET_VIEW" })}>
            Sıfırla
          </button>
        </div>
      </header>

      <SceneErrorBoundary
        key={sceneVersion}
        fallback={
          <section className="error-panel" role="alert">
            <p className="eyebrow">3D sahne açılamadı</p>
            <h1>Modeli yeniden deneyelim.</h1>
            <button type="button" className="primary-action" onClick={() => setSceneVersion((value) => value + 1)}>
              Tekrar dene
            </button>
          </section>
        }
      >
        <HadrianScene
          selectedKey={state.selectedKey}
          visitedKeys={state.visitedKeys}
          showHotspots={state.phase === "explore"}
          resetVersion={state.resetVersion}
          reducedMotion={reducedMotion}
          onSelect={(key) => dispatch({ type: "SELECT_STORY", key })}
          onDeselect={() => dispatch({ type: "CLOSE_STORY" })}
          onReady={handleReady}
        />
      </SceneErrorBoundary>

      {state.phase === "loading" && (
        <div className="loading-panel" role="status" aria-live="polite">
          <p className="eyebrow">Hadrian Kapısı hazırlanıyor</p>
          <strong>{Math.round(progress)}%</strong>
          <div className="loading-track"><span style={{ width: `${progress}%` }} /></div>
        </div>
      )}
      {state.phase === "intro" && <IntroCard onStart={() => dispatch({ type: "START_EXPLORING" })} />}
      {state.phase === "explore" && !activeStory && (
        <p className="explore-hint">
          {availableStories.length === 5 ? "Bir noktaya dokun ve hikâyeyi aç." : `${availableStories.length} nokta hazır.`}
        </p>
      )}
      {activeStory && (
        <StorySheet
          story={activeStory}
          visitedCount={state.visitedKeys.length}
          onClose={() => dispatch({ type: "CLOSE_STORY" })}
          onReset={() => dispatch({ type: "RESET_VIEW" })}
        />
      )}
    </main>
  );
}
```

- [ ] **Step 7: Add the no-SSR client entry and App Router page**

Create `apps/web/src/features/hadrian/HadrianExperienceClient.tsx`:

```tsx
"use client";

import dynamic from "next/dynamic";

const HadrianExperience = dynamic(() => import("./HadrianExperience"), {
  ssr: false,
  loading: () => <div className="boot-screen">3D deneyim hazırlanıyor…</div>,
});

export function HadrianExperienceClient() {
  return <HadrianExperience />;
}
```

Replace `apps/web/src/app/page.tsx` with:

```tsx
import { HadrianExperienceClient } from "@/features/hadrian/HadrianExperienceClient";

export default function Home() {
  return <HadrianExperienceClient />;
}
```

Replace `apps/web/src/app/layout.tsx` with:

```tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TouriQR · Hadrian Kapısı",
  description: "Hadrian Kapısı'nı beş hikâye noktasıyla keşfet.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b1018",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Implement the mobile-first visual system**

Replace `apps/web/src/app/globals.css` with the complete stylesheet from the design. It must define these exact behavioral rules:

```css
:root {
  --graphite: #0b1018;
  --panel: rgba(21, 26, 34, 0.9);
  --panel-border: rgba(255, 255, 255, 0.1);
  --text: #f6f0e5;
  --muted: #b7b0a4;
  --cyan: #67e8f9;
  --gold: #f3c76b;
  color-scheme: dark;
}

* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; background: var(--graphite); }
body { color: var(--text); font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
button { font: inherit; }
.experience-shell { position: relative; width: 100%; height: 100svh; overflow: hidden; background: radial-gradient(circle at 50% 32%, #1b2835 0, var(--graphite) 58%); }
.hadrian-canvas { position: absolute !important; inset: 0; width: 100% !important; height: 100% !important; }
.experience-header { position: absolute; z-index: 30; top: 0; left: 0; right: 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; padding: max(1rem, env(safe-area-inset-top)) 1rem 0; pointer-events: none; }
.brand, .location-label, .eyebrow, .story-progress { margin: 0; }
.brand { color: var(--cyan); font-size: .75rem; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; }
.location-label { margin-top: .3rem; color: var(--text); font-size: .9rem; }
.header-actions { display: flex; align-items: center; gap: .65rem; pointer-events: auto; }
.header-actions > span { display: grid; place-items: center; min-width: 2.6rem; min-height: 2.6rem; border: 1px solid var(--panel-border); border-radius: 999px; background: rgba(11, 16, 24, .66); }
.intro-card, .story-sheet, .loading-panel, .error-panel { position: absolute; z-index: 40; left: 1rem; right: 1rem; bottom: max(1rem, env(safe-area-inset-bottom)); padding: 1.25rem; border: 1px solid var(--panel-border); border-radius: 1.5rem; background: var(--panel); backdrop-filter: blur(18px); box-shadow: 0 24px 70px rgba(0,0,0,.35); }
.intro-card h1, .story-sheet h2, .error-panel h1 { margin: .35rem 0 .7rem; font-family: Georgia, "Times New Roman", serif; font-weight: 500; line-height: 1.02; }
.intro-card h1 { font-size: clamp(2rem, 11vw, 3.7rem); }
.story-sheet h2 { font-size: clamp(1.8rem, 8vw, 2.9rem); }
.intro-card p, .story-sheet p, .error-panel p { color: var(--muted); line-height: 1.6; }
.eyebrow { color: var(--gold) !important; font-size: .72rem; font-weight: 800; letter-spacing: .13em; text-transform: uppercase; }
.primary-action, .text-action, .icon-action { min-height: 44px; border: 0; cursor: pointer; }
.primary-action { width: 100%; margin-top: .55rem; border-radius: 999px; background: var(--cyan); color: #071117; font-weight: 800; }
.text-action { padding: .55rem .8rem; border-radius: 999px; background: rgba(255,255,255,.08); color: var(--text); }
.icon-action { min-width: 44px; border-radius: 999px; background: rgba(255,255,255,.08); color: var(--text); font-size: 1.5rem; }
.story-sheet__header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
.story-progress { margin-top: .25rem; color: var(--muted); font-size: .82rem; }
.loading-panel { bottom: 2rem; }
.loading-panel strong { display: block; margin: .4rem 0; font-size: 2rem; }
.loading-track { height: 4px; overflow: hidden; border-radius: 999px; background: rgba(255,255,255,.08); }
.loading-track span { display: block; height: 100%; border-radius: inherit; background: var(--cyan); transition: width .2s ease; }
.explore-hint { position: absolute; z-index: 20; left: 50%; bottom: max(1.2rem, env(safe-area-inset-bottom)); transform: translateX(-50%); width: max-content; max-width: calc(100% - 2rem); margin: 0; padding: .75rem 1rem; border: 1px solid var(--panel-border); border-radius: 999px; background: rgba(11,16,24,.74); color: var(--muted); font-size: .85rem; text-align: center; pointer-events: none; }
.hotspot-button { position: relative; display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 1px solid rgba(255,255,255,.55); border-radius: 50%; background: rgba(11,16,24,.82); color: var(--text); font-weight: 800; box-shadow: 0 0 0 6px rgba(103,232,249,.08); cursor: pointer; transition: transform .2s ease, background .2s ease, color .2s ease; }
.hotspot-button::after { content: ""; position: absolute; inset: -8px; border: 1px solid rgba(103,232,249,.28); border-radius: inherit; }
.hotspot-button:hover, .hotspot-button:focus-visible, .hotspot-button[data-state="active"] { outline: none; transform: scale(1.08); background: var(--cyan); color: #071117; }
.hotspot-button[data-state="visited"] { border-color: var(--gold); color: var(--gold); }
.boot-screen, .scene-fallback { display: grid; min-height: 100svh; place-items: center; background: var(--graphite); color: var(--muted); }

@media (min-width: 800px) {
  .experience-header { padding: 1.5rem 2rem 0; }
  .intro-card, .story-sheet, .error-panel { left: auto; right: 2rem; bottom: 2rem; width: min(430px, calc(100% - 4rem)); }
  .loading-panel { left: 2rem; right: auto; width: 340px; }
  .intro-card, .story-sheet { padding: 1.6rem; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
}
```

- [ ] **Step 9: Run tests, lint, and production build**

```bash
cd apps/web
pnpm test
pnpm lint
pnpm build
```

Expected: 8 tests PASS, ESLint exits 0, and Next.js production build completes.

- [ ] **Step 10: Commit the experience UI**

```bash
git add apps/web/src/app apps/web/src/features/hadrian/HadrianExperienceClient.tsx apps/web/src/features/hadrian/HadrianExperience.tsx apps/web/src/features/hadrian/IntroCard.tsx apps/web/src/features/hadrian/StorySheet.tsx apps/web/src/features/hadrian/StorySheet.test.tsx apps/web/src/features/hadrian/SceneErrorBoundary.tsx
git commit -m "feat: add Hadrian narrative experience"
```

---

### Task 6: Browser verification and handoff

**Files:**
- Create: `apps/web/README.md`
- Modify only if browser verification exposes a defect: files under `apps/web/src/`.

**Interfaces:**
- Consumes: the complete app and copied GLB.
- Produces: verified mobile and desktop behavior plus concise run instructions.

- [ ] **Step 1: Write the run and interaction guide**

Create `apps/web/README.md`:

````md
# TouriQR Hadrian Gate Demo

## Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Experience

1. Wait for `hadrian-gate.glb` to load.
2. Read the opening card and select **Keşfet**.
3. Select any of the five numbered hotspots.
4. Read the Turkish story card while the camera focuses on the named GLB target.
5. Orbit or zoom the model, close the card, or select **Sıfırla**.

## Checks

```bash
pnpm check:glb
pnpm test
pnpm lint
pnpm build
```

The demo intentionally excludes QR scanning, routes, additional landmarks, audio, CMS integration, analytics, AR, and deployment.
````

- [ ] **Step 2: Run the complete local verification suite**

```bash
cd apps/web
pnpm check:glb
pnpm test
pnpm lint
pnpm build
git diff --check
```

Expected: GLB contract PASS, 8 unit tests PASS, lint and build exit 0, and `git diff --check` prints no output.

- [ ] **Step 3: Start the production-like development server**

Run:

```bash
cd apps/web
pnpm dev
```

Expected: Next.js reports a ready local URL at `http://localhost:3000`.

- [ ] **Step 4: Verify a phone viewport in a real browser**

At 390 × 844:

1. Open `/` and confirm the loading percentage resolves.
2. Confirm the model and opening card are visible without horizontal overflow.
3. Select **Keşfet** and confirm five numbered hotspot buttons appear.
4. Select hotspot 4 and confirm the title `Attaleia'ya eşik` appears.
5. Confirm the camera moves toward the center threshold and the card reports `1/5 keşfedildi`.
6. Select **Görünümü sıfırla** and confirm the card closes and the default composition returns.
7. Confirm browser console contains no errors.
8. Save a screenshot to `output/playwright/hadrian-mobile.png`.

- [ ] **Step 5: Verify a desktop viewport in a real browser**

At 1440 × 900:

1. Confirm the story card docks on the right.
2. Confirm the whole gate, all three arches, and both towers remain visible in the default composition.
3. Select the columns hotspot and confirm camera focus plus `Sütunların derinliği`.
4. Orbit the model and confirm hotspot buttons remain anchored.
5. Confirm browser console contains no errors.
6. Save a screenshot to `output/playwright/hadrian-desktop.png`.

- [ ] **Step 6: Commit verified handoff documentation and any scoped browser fixes**

```bash
git add apps/web/README.md apps/web/src
git commit -m "docs: verify Hadrian R3F demo"
```

- [ ] **Step 7: Final repository status**

```bash
git status --short
git log --oneline -6
```

Expected: no uncommitted `apps/web` changes and six feature commits visible, with unrelated `docs/3d-gen/README.md` still left untouched if it remains untracked from the earlier prompt-package task.
