# Task 3 report — Cinematic client hero

Status: **DONE**

## Outcome

Implemented the cinematic landing hero as one client-only, dynamically imported React Three Fiber Canvas. A single mutable normalized progress ref is written by GSAP ScrollTrigger and read by R3F `useFrame`, so scroll updates do not trigger React renders.

Desktop uses one hero pin over `+=120%` (approximately 220svh total) with `scrub: 0.9`. Mobile uses the same native document scroll without pinning. Reduced motion creates no ScrollTrigger, sets the final model/camera composition, and leaves all HTML copy visible.

## TDD evidence

RED:

```text
pnpm test -- src/features/landing/hero-motion.test.ts
exit 1
FAIL src/features/landing/hero-motion.test.ts
Error: Cannot find module './hero-motion'
```

The failing test was added before the helper existed and described clamping plus real-bounds-based endpoint poses.

GREEN:

```text
pnpm test -- src/features/landing/hero-motion.test.ts
exit 0
Test Files 1 passed (1)
Tests 1 passed (1)
```

The helper uses the measured GLB bounds:

- min `[-6.9, 0, -2.4]`
- max `[6.9, 8, 2.4]`
- center `[0, 4, 0]`
- size `[13.8, 8, 4.8]`

## Changed files

- `apps/web/src/features/landing/HeroExperienceClient.tsx`
- `apps/web/src/features/landing/HeroCanvas.tsx`
- `apps/web/src/features/landing/HeroModel.tsx`
- `apps/web/src/features/landing/HeroCameraRig.tsx`
- `apps/web/src/features/landing/useHeroScroll.ts`
- `apps/web/src/features/landing/hero-motion.ts`
- `apps/web/src/features/landing/hero-motion.test.ts`
- `apps/web/src/features/landing/LandingPage.tsx`
- `apps/web/src/features/landing/landing.module.css`
- `apps/web/package.json`
- `apps/web/pnpm-lock.yaml`

## Performance and accessibility choices

- One top-level `dynamic(() => import("./HeroCanvas"), { ssr: false })` inside the small `HeroExperienceClient` Client Component boundary.
- One Canvas, DPR capped at `[1, 1.5]`, alpha-enabled high-performance WebGL, no OrbitControls, no post-processing.
- Three cheap non-shadow lights and one-frame `ContactShadows` at resolution 256.
- Only `/models/hadrian-gate.glb` is preloaded by the hero chunk.
- The GLB scene is deep-cloned and every mesh material is cloned, preserving the source PBR materials and avoiding shared-material mutation.
- Camera/model transforms are deterministic functions of the measured bounds and normalized progress.
- `useGSAP` owns the timeline lifecycle; `gsap.matchMedia()` is reverted on cleanup.
- GSAP animates only transform/opacity on hero copy, pilot signal, and header. It does not animate body layout dimensions.
- Native scrolling remains authoritative; no smooth-scroll library or scroll proxy is present.
- Canvas, loader, and CSS scene are decorative and hidden from assistive technology. The semantic copy, links, navigation, and CSS silhouette remain server-rendered and visible without JavaScript/WebGL.
- The opaque WebGL background was removed after visual review so the alpha Canvas composes with the CSS atmosphere. The CSS gate fallback is retained and hidden only after the GLB has rendered its first frame and explicit readiness is set.
- Reduced motion disables the loader rotation as well as pin/scrub choreography.

## Verification

```text
pnpm test
exit 0 — 7 test files passed, 13 tests passed

pnpm exec tsc --noEmit
exit 0

pnpm exec eslint \
  src/features/landing/HeroExperienceClient.tsx \
  src/features/landing/HeroCanvas.tsx \
  src/features/landing/HeroModel.tsx \
  src/features/landing/HeroCameraRig.tsx \
  src/features/landing/useHeroScroll.ts \
  src/features/landing/hero-motion.ts \
  src/features/landing/hero-motion.test.ts \
  src/features/landing/LandingPage.tsx
exit 0

pnpm build
exit 0 — Next.js 16.2.10 production build and static prerender succeeded
```

Browser verification:

- 1440×900: one Canvas, no horizontal overflow, zero console errors; at `scrollY=950`, hero top remained `0`, header was compact, and copy opacity reflected scrub progress.
- 375×812: one Canvas, `body.scrollWidth === innerWidth === 375`, hero remained `position: relative` (no mobile hard pin).
- Reduced motion at 1440×900: media query matched, zero `.pin-spacer` elements, no inline pinned hero position, copy opacity `1`, and one Canvas.
- Artifacts: `output/playwright/task-3-desktop-1440.png`, `output/playwright/task-3-mobile-375.png`, and `output/playwright/task-3-reduced-motion.png` (not committed).

## Self-review and concern

- Confirmed there is exactly one Canvas and one desktop pin.
- Confirmed no scroll-driven React state updates.
- Confirmed `ssr: false` is declared at module top inside a Client Component, per the installed Next 16 guide.
- Confirmed unrelated/untracked model, design, docs, and output files are not part of the commit.
- The browser console has one upstream dependency warning: `THREE.Clock` is deprecated in favor of `THREE.Timer`. It originates from the current R3F/Three runtime rather than Task 3 application code; there are zero console errors and no user-visible failure.
- `pnpm add` initially pruned Rolldown's Darwin ARM64 optional binding while relinking. The lockfile still declared it; `pnpm install --force` rematerialized the binding and all subsequent test/build commands passed.

## Review fixes — readiness, failure containment, and demand rendering

Two Important review findings were addressed in follow-up.

### Focused TDD evidence

RED:

```text
pnpm test -- src/features/landing/hero-motion.test.ts
exit 1
Test Files 1 failed (1)
Tests 1 failed | 1 passed (2)
TypeError: createHeroPose is not a function
```

The new test was added first and required:

- exact midpoint interpolation at normalized progress `0.5`;
- mutation of a caller-owned pose object;
- preservation of the pose object and all four nested tuple identities.

GREEN:

```text
pnpm test -- src/features/landing/hero-motion.test.ts
exit 0
Test Files 1 passed (1)
Tests 2 passed (2)
```

`writeHeroPose(target, progress)` now mutates and returns one reusable target. The R3F runtime owns one pose and computes it once in the priority `-1` controller frame; the same values are applied to the model and camera. The duplicate per-frame allocation paths and redundant `camera.updateMatrixWorld()` call were removed.

### Explicit readiness and failure behavior

- The dynamic loading fallback no longer controls the spinner. `HeroExperienceClient` owns explicit `loading | ready | failed` state.
- The spinner persists through dynamic Canvas mount and GLB suspension. Readiness is reported once, on the browser frame following the first R3F frame that contains the model.
- The closest `[data-hero-scene-slot]` receives `data-webgl-ready="true"` only in `ready`; CSS hides the silhouette only for that attribute. The former `:has(canvas)` heuristic was removed.
- A local React error boundary contains dynamic chunk, GLB, and R3F render errors. `failed` removes the spinner and readiness attribute while preserving the server HTML and CSS silhouette.
- A WebGL2-only preflight avoids mounting Canvas when the required renderer context is unavailable.
- The installed R3F `Canvas.fallback` was inspected before use. In `@react-three/fiber@9.6.1`, it is rendered unconditionally as the HTML children of `<canvas>` rather than as an availability-only branch, so it cannot safely fire an unavailable callback. The prop remains `null`; true unavailability is handled by the preflight and rendering failures by the local boundary.

Browser state evidence:

```text
Delayed GLB, after Canvas mount:
status=loading, ready=null, canvasCount=1, spinnerVisible=true,
silhouetteOpacity=0.68

After first model frame:
status=ready, ready=true, spinnerVisible=false, silhouetteOpacity=0

Aborted GLB:
status=failed, ready=null, spinnerVisible=false, silhouetteOpacity=0.68,
headline/main still present

Unavailable WebGL:
status=failed, ready=null, canvasCount=0, spinnerVisible=false,
silhouetteOpacity=0.68, headline present
```

### Demand rendering and invalidation

- Canvas now uses `frameloop="demand"`.
- `DemandInvalidator` registers the Canvas `invalidate` function into the shared ref and clears it on unmount.
- Every progress write—desktop/mobile match-media initialization, ScrollTrigger scrub updates, reduced motion, and cleanup—calls the registered invalidator.
- Canvas registration also invalidates once, covering progress written before the Canvas chunk mounted.
- GLB resolution still invalidates via R3F Suspense, and the controller handles the first model-bearing frame.

Runtime evidence:

```text
Desktop before scroll:
scrollY=0, status=ready, copyOpacity=1, header=hero

Desktop after wheel 950:
scrollY=950, heroTop=0, status=ready, copyOpacity=0.2388, header=compact

Reduced motion:
reduced=true, status=ready, ready=true, pinSpacers=0,
inlinePosition="", copyOpacity=1
```

### Fresh follow-up verification

```text
pnpm test -- src/features/landing/hero-motion.test.ts \
  src/features/landing/LandingPage.test.tsx
exit 0 — 2 files passed, 5 tests passed

pnpm test
exit 0 — 7 files passed, 14 tests passed

pnpm exec tsc --noEmit
exit 0

pnpm exec eslint \
  src/features/landing/HeroExperienceClient.tsx \
  src/features/landing/HeroCanvas.tsx \
  src/features/landing/HeroModel.tsx \
  src/features/landing/HeroCameraRig.tsx \
  src/features/landing/useHeroScroll.ts \
  src/features/landing/hero-motion.ts \
  src/features/landing/hero-motion.test.ts
exit 0 — no warnings

pnpm build
exit 0 — Next.js 16.2.10 production compile, TypeScript, and static prerender succeeded
```

The only remaining browser-console notice on successful runtime probes is the upstream `THREE.Clock` deprecation warning already documented above; there are no successful-path console errors.

## Final blocker fix — WebGL2 parity and renderer-construction failure

The preflight and actual renderer now use the same context requirements:

```text
alpha=true
antialias=true
powerPreference=high-performance
context=webgl2 only
```

`probeWebGL2()` rejects missing or already-lost contexts and always attempts to release the detached probe context from `finally` through `WEBGL_lose_context?.loseContext()`. The renderer is now created by the R3F `gl` factory with the provided Canvas/default context parameters plus the same three attributes.

Renderer construction is wrapped synchronously. If `new WebGLRenderer(...)` throws, `onFailure` is queued before the error is rethrown. This is necessary because the installed R3F `CanvasImpl` awaits `root.configure()` without forwarding configure rejection through its child React error boundary. Failed state sets `canRenderCanvas=false`, so the dynamic Canvas unmounts, the spinner ends, and the semantic/CSS fallback remains.

Focused TDD evidence:

```text
pnpm test -- src/features/landing/hero-webgl.test.ts
RED exit 1 — Cannot find module './hero-webgl'

pnpm test -- src/features/landing/hero-webgl.test.ts
GREEN exit 0 — 1 file passed, 2 tests passed
```

The focused tests assert:

- only `webgl2` is requested;
- the exact Canvas renderer attributes are used;
- a healthy context passes;
- a lost context fails;
- both healthy and lost detached contexts call `loseContext()` once.

Isolated browser probes:

```text
WebGL1-only:
webgl2Calls=1, webgl1Calls=0, status=failed, canvasCount=0,
spinner=false, silhouetteOpacity=0.68

Explicit WebGL2 release:
releaseCount=1, status=ready, data-webgl-ready=true

Forced renderer constructor failure after successful preflight:
webgl2Calls=2, status=failed, ready=null, canvasCount=0,
spinner=false, silhouetteOpacity=0.68, semantic headline preserved

Untouched normal:
status=ready, data-webgl-ready=true, canvasCount=1,
spinner=false, silhouetteOpacity=0

Reduced motion:
reduced=true, status=ready, data-webgl-ready=true,
pinSpacers=0, copyOpacity=1
```

The forced failure deliberately produces the rethrown R3F configure rejection in the development console; the explicit failed DOM state is reached first and the page remains usable. Successful normal and reduced probes have zero console errors and only the upstream `THREE.Clock` deprecation warning.

Final fresh verification:

```text
pnpm test
exit 0 — 8 files passed, 16 tests passed

pnpm exec tsc --noEmit
exit 0

pnpm exec eslint \
  src/features/landing/HeroExperienceClient.tsx \
  src/features/landing/HeroCanvas.tsx \
  src/features/landing/hero-webgl.ts \
  src/features/landing/hero-webgl.test.ts
exit 0 — no warnings

pnpm build
exit 0 — Next.js production compile, TypeScript, and static prerender passed
```
