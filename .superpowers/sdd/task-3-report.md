# Task 3 report — Cinematic client hero

Status: **DONE_WITH_CONCERNS**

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
- The opaque WebGL background was removed after visual review so the alpha Canvas composes with the CSS atmosphere. The CSS gate fallback is retained and hidden only once a Canvas exists.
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
