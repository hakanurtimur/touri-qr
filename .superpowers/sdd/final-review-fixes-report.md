# Final review fixes report

Date: 2026-07-24

## Scope

- Added the user-provided `hidirlik-tower.glb` asset.
- Locked the four `model-ready` pilot stops to four valid GLB files.
- Added a cleanup-safe `webglcontextlost` listener on the live Three.js renderer canvas.
- Removed the loading spinner from server/no-JavaScript markup while preserving the hydrated loading state.

## Red to green evidence

The focused test command was first run with the new contracts before their
implementation:

```text
pnpm test -- src/features/landing/hero-webgl-events.test.ts \
  src/features/landing/LandingPage.test.tsx \
  src/features/landing/landing-content.test.ts
```

RED:

- `hero-webgl-events.test.ts` could not resolve the not-yet-created event helper.
- `LandingPage.test.tsx` found `heroCanvasLoading` in static markup.
- The GLB contract test already passed against the supplied Hıdırlık asset.

GREEN:

```text
Test Files  3 passed (3)
Tests       8 passed (8)
```

The context-loss unit contract uses Happy DOM and proves that a real,
cancelable `webglcontextlost` event is prevented, invokes the terminal failure
callback once, and no longer invokes it after cleanup.

The static-render contract proves that neither `heroCanvasLoading` nor
`data-hero-loading` appears before hydration.

## Asset contract

The content test requires this exact mapping:

| Pilot stop | Committed asset |
| --- | --- |
| `hadrian-gate` | `hadrian-gate.glb` |
| `hesapci-street` | `hesapci-street.glb` |
| `kesik-minare` | `kesik-minare.glb` |
| `hidirlik-tower` | `hidirlik-tower.glb` |

It explicitly excludes `yivli-minaret` and `old-marina`. For each mapped file,
the test verifies the GLB magic, version 2 header, declared byte length, JSON
chunk, and non-empty nodes and meshes.

The supplied Hıdırlık asset is 1,738,576 bytes with SHA-256:

```text
c765689e71708b14f0b18c5e24d91d340f3049368cb761dc51ee320193a40db1
```

## Implementation notes

- `WebGLContextLossGuard` registers against `renderer.domElement`, not a probe
  canvas.
- The listener calls `preventDefault()` and the existing `onFailure` terminal
  path. That path sets the hero to `failed`, disables the canvas, removes the
  readiness attribute, and leaves the CSS silhouette and semantic hero content
  in place.
- The cleanup returned by `registerWebGLContextLoss` removes the listener when
  the Canvas unmounts.
- Hydration is recorded inside the existing animation-frame preflight. The
  spinner and its `data-hero-loading` marker render only after that point and
  only while status remains `loading`.

## Verification

```text
pnpm test
  Test Files  10 passed (10)
  Tests       23 passed (23)

pnpm lint
  PASS

pnpm exec tsc --noEmit
  PASS

pnpm build
  PASS
  Routes: /, /experience/hadrian
  Both routes statically prerendered.

node /Users/admin/.agents/skills/impeccable/scripts/detect.mjs \
  --json apps/web/src/features/landing/HeroExperienceClient.tsx
  []

git diff --check
  PASS
```

The first sandboxed build attempt could not reach Google Fonts. Re-running the
same build with approved network access completed successfully.

## Browser verification handoff

The local browser verification could not run in this agent: the Playwright CLI
package launcher stalled, and the in-app browser runtime reported no available
browser after its prescribed recovery check. No browser claim is made here.

The parent agent should complete these checks on the canonical port 3000:

1. `/` reaches `data-hero-status="ready"`.
2. Dispatching a cancelable `webglcontextlost` event on the live hero canvas
   returns `false` and transitions to `failed`.
3. The failed state has no canvas, no loader, no readiness attribute, while the
   CSS silhouette, headline, and CTA remain.
4. With JavaScript disabled, the static page contains no
   `[data-hero-loading]`.
5. `/experience/hadrian` remains functional.
