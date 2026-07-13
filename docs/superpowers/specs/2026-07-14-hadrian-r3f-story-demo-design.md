# Hadrian Gate R3F Story Demo Design

## Goal

Build a mobile-first responsive Next.js prototype that loads the finished `hadrian-gate.glb`, opens with a short guided introduction, and then lets the visitor freely explore five story hotspots. The prototype demonstrates how TouriQR turns a named GLB hierarchy into a compact cultural narrative without routes, authentication, a CMS, audio production, or additional landmarks.

## Approved experience

- Interaction model: hybrid — guided opening followed by free hotspot exploration.
- Primary surface: mobile-first responsive web; desktop remains fully usable.
- Narration: short Turkish text cards only; no speech synthesis or recorded audio.
- Scope: one landmark, one page, five hotspots, one GLB.
- Success criterion: on a phone-sized viewport, the visitor can load the model, understand the opening premise, select every hotspot, see a matching camera focus and story card, reset the view, and continue orbiting the model without console errors.

## Technical architecture

Create a standalone Next.js App Router application at `apps/web` using TypeScript and plain global CSS. Runtime dependencies are `next`, `react`, `react-dom`, `three`, `@react-three/fiber`, and `@react-three/drei`. The GLB is copied to `apps/web/public/models/hadrian-gate.glb` and requested from `/models/hadrian-gate.glb`.

The page shell is a server component, while the interactive experience is a dynamically loaded client component with server-side rendering disabled for the WebGL subtree. The R3F `Canvas` owns only the Three.js scene. DOM overlays, story cards, controls, loading progress, and error states stay in React/HTML for accessibility and responsive layout.

## Component boundaries

### `HadrianExperience`

Owns experience state: `intro`, `explore`, selected story key, visited keys, and reset actions. It renders the scene, header status, intro card, story sheet, and compact hotspot progress. It does not know Three.js object internals.

### `HadrianScene`

Creates the `Canvas`, neutral heritage lighting, camera controls, model suspense boundary, progress reporting, and background treatment. It receives the selected story key and emits hotspot selection events.

### `HadrianModel`

Loads `/models/hadrian-gate.glb` with `useGLTF`, validates the expected root, mesh, hotspot, and focus names, and exposes a stable story-node contract. It renders the original scene without rotating the root. Named hotspot Empty nodes become accessible HTML buttons positioned in world space. Named focus nodes provide world-space camera targets. Selecting a story applies a restrained emissive tint to the associated cloned materials and restores them on deselection.

### `CameraRig`

Uses Drei `CameraControls`. The default pose is a three-quarter front composition showing all arches and both towers. On selection it reads the matching `focus_*` world position, derives a camera offset appropriate to the story, and calls a smooth `setLookAt`. Reset returns to the default composition. Orbit remains enabled with bounded polar angle and distance.

### `StorySheet`

Displays one Turkish title and two or three short sentences, a `Kapat` action, progress such as `2/5 keşfedildi`, and a reset-view action. On mobile it is a bottom sheet; on wider screens it becomes a right-side card.

### Story data

Keep content and node mappings in a typed `hadrianStories.ts` module. Each entry contains the story key, title, body, hotspot node, focus node, linked mesh names, and camera offset. The five entries are:

1. `triple_arches` — the monumental rhythm of the three openings.
2. `columns` — vertical scale, repetition, and ceremonial depth.
3. `upper_structure` — the upper stone mass unifying three arches.
4. `city_threshold` — crossing from modern Antalya into old Attaleia.
5. `towers` — framing towers and the gate's later defensive context.

## Interaction flow

1. The page loads with the gate in a calm three-quarter composition and a visible model-loading state.
2. When ready, an opening card states that Hadrian's Gate was built for Hadrian's 130 CE visit and invites the visitor to cross from modern Antalya into Attaleia.
3. `Keşfet` dismisses the intro and reveals the five hotspot buttons.
4. Selecting a hotspot moves the camera toward its `focus_*` target, subtly highlights the linked meshes, marks the story visited, and opens the story sheet.
5. The visitor may orbit, zoom within limits, select another hotspot, close the sheet, or reset the camera.
6. Selecting empty canvas closes the active story without losing visited progress.

Hotspots remain screen-readable and touch-friendly. They use semantic buttons with `aria-label` text, a minimum 44 px touch target, a visible focus state, and reduced-motion behavior that shortens or removes camera animation.

## Visual direction

Use the established heritage palette: graphite background, warm stone model, cyan interaction accents, and restrained gold for historical labels. The scene uses a soft hemisphere light, one key directional light, and a subtle contact shadow. No HDR download, bloom, baked UI marker, floor grid, or decorative 3D environment is required. The visual hierarchy prioritizes the gate, then the active hotspot, then the story card.

## Performance

- Preload the 6.9 MB GLB after the page client bundle initializes.
- Limit canvas DPR to `[1, 1.5]` on mobile-responsive rendering.
- Keep antialiasing enabled and avoid real-time cast shadows from the full model.
- Use one contact-shadow pass and no postprocessing.
- Clone only materials that need selection tinting; never mutate the cached `useGLTF` scene globally.
- Keep the model's meter scale, identity root rotation, and existing material assignments.

## Failure handling

- Show determinate loading progress while the GLB downloads.
- If WebGL or model loading fails, replace the canvas with a readable retry panel.
- If a required root, hotspot, focus, or story mesh is missing, log one structured diagnostic and keep the rest of the landmark usable. Disable only the affected hotspot.
- Never invent world positions when a named focus node is missing; fall back to the default camera pose.

## Verification

- Unit-test the five-entry story mapping, unique node names, and full GLB contract list.
- Add a local contract script that parses the binary GLB JSON chunk and asserts the expected root, ten meshes, five hotspots, and five focus nodes.
- Run TypeScript, ESLint, unit tests, and a production Next.js build.
- Run browser smoke checks at a phone viewport and a desktop viewport: model loads, intro dismisses, all hotspot buttons appear, one hotspot opens the correct card, reset works, and no console error occurs.
- Capture one phone and one desktop screenshot for visual verification.

## Out of scope

QR scanning, route selection, additional landmarks, authentication, analytics, CMS integration, localization UI, audio narration, offline caching, AR, geolocation, and production deployment are not part of this first GLB experiment.
