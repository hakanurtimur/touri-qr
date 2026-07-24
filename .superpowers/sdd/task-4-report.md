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
