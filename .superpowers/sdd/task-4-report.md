# Task 4 report — responsive motion and visual polish

Status: complete  
Date: 2026-07-24

## Before audit

The RED pass used the live Next.js page and real Chromium screenshots at 375×812,
768×1024, 1024×768, 1440×900, and 812×375 landscape.

- All five sizes already kept `body.scrollWidth` and
  `document.documentElement.scrollWidth` equal to `innerWidth`.
- At 375×812 the primary content fit, but the pilot signal was crowded against the
  bottom fold.
- At 812×375 the supporting promise and both CTAs were outside the opening
  composition; the hero expanded to 657px rather than adapting to the short viewport.
- The route master and branch SVG paths were always fully drawn; no GSAP route
  narrative existed.
- The hero used arbitrary `z-index` values (`1000`, `100`, `3`, `2`, `1`, `0`,
  `-1`) and a decorative grid overlay rather than semantic layers.
- The 768px composition retained desktop structure, while the 1024px composition
  allowed technical scene metadata to collide with the scroll cue.
- Reduced motion covered the hero only and route/section cleanup was not integrated.

Baseline screenshots:

- `output/playwright/task4-red-375x812.png`
- `output/playwright/task4-red-768x1024.png`
- `output/playwright/task4-red-1024x768.png`
- `output/playwright/task4-red-1440x900.png`
- `output/playwright/task4-red-812x375-landscape.png`

## Implementation

Changed files:

- `apps/web/src/features/landing/useHeroScroll.ts`
  - Added a scrubbed (`0.9`) route timeline for the master and three branch paths.
  - Kept the route timeline unpinned; the hero remains the only pinned section.
  - Added restrained, once-only entrances for at most two elements per section.
  - Entrances are paused with `immediateRender: false`, so server content remains
    visible before motion begins.
  - Added reduced-motion final states and explicit route/entrance style cleanup.
  - Disabled hero pinning for mobile/tablet and short landscape viewports.
- `apps/web/src/features/landing/landing.module.css`
  - Preserved the exact approved palette, Bodoni/Manrope typography, fluid gutter,
    display ceilings, and native document scroll.
  - Replaced arbitrary layers with semantic z-index tokens.
  - Added the shared expo easing token and removed the decorative hero grid.
  - Extended tablet reflow through 820/1100px and added a dedicated short-landscape
    composition.
  - Kept touch targets at 44px minimum, focus rings cyan and visible, and route paths
    final under reduced motion.
- `apps/web/src/app/globals.css`
  - Aligned global aliases to the approved TouriQR tokens and fonts.
  - Added semantic experience layers, global focus visibility, horizontal clipping,
    native smooth anchor scroll with a reduced-motion override, and touch-action.
  - Removed layout-dimension transition from the loading track.
- `apps/web/src/features/landing/landing-motion-integration.test.ts`
  - Added regression coverage for route draw/no-pin, visible server content,
    reduced-motion cleanup, semantic layers, and short-landscape CSS.

## Motion and accessibility decisions

- Native scroll remains authoritative. No Lenis, nested scrolling, or scroll hijack
  was added.
- Hero pinning is restricted to viewports at least 821px wide and 521px tall.
- Route drawing uses stroke dash offset only, with no extra pin.
- Section entrances animate opacity and transform only, begin on viewport entry, and
  clear their inline styles after completion.
- Body copy has no parallax.
- Reduced motion writes the final hero pose, shows final route paths immediately,
  removes entrance transforms, and uses a non-animated header state trigger.
- The existing R3F demand rendering, invalidation refs, WebGL readiness attribute,
  error boundary, fallback silhouette, and canvas lifecycle were not changed.

## After audit

- 375×812, 768×1024, 1024×768, 1440×900, and 812×375:
  `body.scrollWidth === document.documentElement.scrollWidth === innerWidth`.
- No visible link or button measured below 44×44 CSS pixels at any target viewport.
- Keyboard Tab reached the skip link first; computed focus style was a 3px cyan
  outline with 4px offset.
- Route draw changed from offsets `620/162/162/162px` at the page top to
  `137/0/26/62px` during route scroll.
- Chromium reported one `.pin-spacer`, belonging to the hero.
- Reduced motion reported `0px` offsets for all four route paths and `none` for all
  section transforms.
- JavaScript-disabled Chromium rendered all seven semantic sections, the complete
  headline, no canvas, and no horizontal overflow.
- The short-landscape CTA row measured from y=254 to y=298 inside a 375px-tall hero;
  the pilot signal was moved clear of the bottom edge.
- Browser console had no errors. Development mode still emits the existing
  `THREE.Clock` deprecation warning from the R3F stack.

Final screenshots:

- `output/playwright/task4-after-375x812.png`
- `output/playwright/task4-after-768x1024.png`
- `output/playwright/task4-after-1024x768.png`
- `output/playwright/task4-after-1440x900.png`
- `output/playwright/task4-after-812x375-landscape.png`
- `output/playwright/task4-after-375x812-reduced.png`
- `output/playwright/task4-after-375x812-nojs.png`

## Verification

- `pnpm test -- landing-motion-integration.test.ts`
  - RED: 3 expected failures before implementation.
  - GREEN: 3/3 passed after implementation.
- `pnpm test`
  - 9 files passed; 19 tests passed.
- `pnpm exec tsc --noEmit`
  - Passed.
- `pnpm exec eslint src/features/landing/useHeroScroll.ts src/features/landing/landing-motion-integration.test.ts src/features/landing/LandingPage.tsx --max-warnings=0`
  - Passed.
- `node /Users/admin/.agents/skills/impeccable/scripts/detect.mjs apps/web/src/features/landing/LandingPage.tsx apps/web/src/features/landing/landing.module.css apps/web/src/app/globals.css`
  - Passed with zero findings.
- `pnpm build`
  - Initial sandboxed run could not reach Google Fonts.
  - Approved network rerun passed; `/`, `/_not-found`, and
    `/experience/hadrian` were statically generated.

## Concerns

- No release blocker remains.
- The existing development-only `THREE.Clock` deprecation warning is outside the
  Task 4 motion integration and did not produce a runtime error.

## Review fixes

Date: 2026-07-24

### Behavioral motion coverage

- Replaced the source-string motion contract test with
  `landing-motion-integration.test.tsx`, a mounted React hook harness running in
  `happy-dom`.
- Added controlled GSAP, ScrollTrigger, and match-media fakes that execute the hook's
  real desktop and reduced-motion branches.
- The harness now verifies:
  - exactly one pinned desktop hero timeline;
  - exactly one unpinned, scrubbed route timeline;
  - route setup from real per-path `getTotalLength()` values;
  - normalized hero progress writes and render invalidation;
  - reduced motion creates neither hero nor route timelines;
  - final reduced-motion route offsets and cleared entrance transforms;
  - match-media revert and inline route-style cleanup on unmount.
- Retained one narrow static assertion proving semantic section content is not
  CSS-hidden before JavaScript.
- Added `happy-dom@20.11.1` as the only new development dependency.
- Focused RED→GREEN:
  - RED: the mounted cleanup checks failed until the fake correctly modeled GSAP
    camelCase `clearProps` as CSS property names.
  - GREEN: 3/3 mounted motion tests passed.

### Typography and compact landscape

- Split `.geoLabel` and `.chapterLabel`: real geographic metadata remains uppercase
  and tracked; chapter labels are sentence case with normal tracking.
- Raised genuine body copy to at least `1rem` with appropriate line height in:
  - landmark stop descriptions;
  - visitor-flow descriptions;
  - operator capability descriptions;
  - footer explanatory copy;
  - short-landscape hero promise.
- Audited the remaining sub-`1rem` landing text. It is limited to navigation,
  wordmark, geographic/status/duration/route metadata, counters, and decorative
  labels rather than body copy.
- Split the short-landscape navigation rules:
  - below 720px, compact mobile navigation remains active;
  - at 720px and above, full navigation links and CTA return.
- Refined short-height hero widths and display scale so readable 1rem copy and both
  CTAs remain inside the opening composition.

### Review browser audit

- 568×320:
  - compact nav;
  - no header or hero collisions;
  - no horizontal overflow;
  - no visible target below 44×44px;
  - hero actions y=217–261 within the 320px hero;
  - pilot signal y=291–310 without intersecting the actions.
- 667×375:
  - compact nav;
  - no header or hero collisions;
  - no horizontal overflow;
  - no visible target below 44×44px;
  - hero actions y=228–272 and pilot signal y=346–365.
- 812×375:
  - full nav with zero pairwise item collisions;
  - no horizontal overflow;
  - no visible target below 44×44px;
  - hero copy constrained before the rendered monument;
  - hero actions and pilot signal do not intersect.
- Desktop route regression:
  - initial offsets `620/162/162/162px`;
  - during scroll `137/0/26/62px`;
  - exactly one pin spacer.
- Reduced-motion regression:
  - all route offsets `0px`;
  - zero pin spacers;
  - all seven section transforms `none`.

Review screenshots:

- `output/playwright/task4-review-568x320.png`
- `output/playwright/task4-review-667x375.png`
- `output/playwright/task4-review-812x375.png`

### Review verification

- `pnpm test -- landing-motion-integration.test.tsx LandingPage.test.tsx`
  - 2 files passed; 8 tests passed.
- `pnpm test`
  - 9 files passed; 21 tests passed.
- `pnpm exec tsc --noEmit`
  - Passed.
- `pnpm exec eslint src/features/landing/landing-motion-integration.test.tsx src/features/landing/LandingPage.test.tsx src/features/landing/useHeroScroll.ts src/features/landing/LandingPage.tsx --max-warnings=0`
  - Passed.
- `node /Users/admin/.agents/skills/impeccable/scripts/detect.mjs apps/web/src/features/landing/LandingPage.tsx apps/web/src/features/landing/landing.module.css apps/web/src/app/globals.css`
  - Passed with zero findings.
- `pnpm build`
  - Passed; `/`, `/_not-found`, and `/experience/hadrian` were statically generated.
