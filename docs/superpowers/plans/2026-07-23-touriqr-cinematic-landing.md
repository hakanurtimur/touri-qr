# TouriQR Cinematic Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Antalya-wide, Kaleiçi-pilot cinematic landing with a scroll-driven Hadrian Gate hero and a complete accessible HTML fallback.

**Architecture:** The App Router page remains server-rendered and owns all copy. A leaf client boundary dynamically loads one R3F hero and a scoped GSAP ScrollTrigger timeline. Landing content is held in a typed data module so route claims can be tested independently from animation.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS Modules, GSAP, `@gsap/react`, React Three Fiber 9, Drei 10, Three 0.185, Vitest, Playwright.

## Global Constraints

- TouriQR is an Antalya platform; Kaleiçi is the first live pilot.
- Headline is `Antalya'yı okut. Hikâyenin içine gir.`
- Primary CTA is `Rotayı keşfet`.
- No fictional analytics, testimonials, ratings, or partner logos.
- Use one pinned hero section and one R3F Canvas.
- Native scrolling, WCAG 2.2 AA, 44px targets, and reduced-motion fallback are mandatory.
- Keep the existing Three 0.185 and R3F 9 dependency contract.

---

### Task 1: Typed landing content

**Files:**
- Create: `apps/web/src/features/landing/landing-content.test.ts`
- Create: `apps/web/src/features/landing/landing-content.ts`

**Interfaces:**
- Produces: `LANDING_ROUTES`, `PILOT_STOPS`, `LANDING_COPY`.
- Consumed by: the server-rendered landing sections.

- [ ] Write a failing test that imports the three exports and asserts the Antalya headline, Kaleiçi pilot language, exact route durations, six unique stop IDs, and absence of numeric analytics claims.
- [ ] Run `pnpm test src/features/landing/landing-content.test.ts` and verify `landing-content` cannot be resolved.
- [ ] Implement the typed constants with the approved Turkish copy.
- [ ] Run the focused test and verify it passes.

### Task 2: Server landing and experience route

**Files:**
- Modify: `apps/web/src/app/page.tsx`
- Modify: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/app/experience/hadrian/page.tsx`
- Create: `apps/web/src/features/landing/LandingPage.test.tsx`
- Create: `apps/web/src/features/landing/LandingPage.tsx`
- Create: `apps/web/src/features/landing/landing.module.css`

**Interfaces:**
- Consumes: typed landing content.
- Produces: the static semantic page and `/experience/hadrian` CTA destination.

- [ ] Write a failing static-markup test that expects one `h1`, the Antalya headline, Kaleiçi pilot wording, three route names, the CTA link, and a skip link.
- [ ] Run the focused test and verify `LandingPage` is missing.
- [ ] Implement semantic header, hero copy, platform statement, route rows, pilot atlas, three-step flow, operator capability, closing CTA, and footer.
- [ ] Move the existing Hadrian client experience behind `/experience/hadrian`.
- [ ] Run focused and full tests.

### Task 3: Cinematic client hero

**Files:**
- Create: `apps/web/src/features/landing/HeroExperienceClient.tsx`
- Create: `apps/web/src/features/landing/HeroCanvas.tsx`
- Create: `apps/web/src/features/landing/HeroModel.tsx`
- Create: `apps/web/src/features/landing/HeroCameraRig.tsx`
- Create: `apps/web/src/features/landing/useHeroScroll.ts`
- Modify: `apps/web/package.json`
- Modify: `apps/web/pnpm-lock.yaml`

**Interfaces:**
- Produces: a dynamically loaded decorative hero with normalized progress.
- Consumes: `/models/hadrian-gate.glb` and hero DOM data attributes.

- [ ] Add `gsap` and `@gsap/react` with pnpm.
- [ ] Implement a client-only dynamic boundary with an accessible loading fallback.
- [ ] Clone the GLB scene, retain PBR materials, and use one Canvas with capped DPR.
- [ ] Use `useGSAP`, ScrollTrigger `scrub: 0.9`, scoped cleanup, and `gsap.matchMedia` for desktop/mobile/reduced-motion paths.
- [ ] Drive camera and model transforms from one mutable normalized progress ref without React re-rendering on scroll.

### Task 4: Responsive motion and visual polish

**Files:**
- Modify: `apps/web/src/features/landing/landing.module.css`
- Modify: `apps/web/src/app/globals.css`

**Interfaces:**
- Consumes: landing markup and hero data attributes.
- Produces: the approved Cinematic Heritage Journey presentation.

- [ ] Implement exact design tokens, type scale, fluid gutter, semantic z-index scale, and focus states.
- [ ] Implement the route SVG draw, section transitions, sticky hero, mobile composition, and WebGL fallback.
- [ ] Add `prefers-reduced-motion`, landscape, 375px, 768px, 1024px, and 1440px rules.
- [ ] Ensure content is visible before GSAP starts and the page never scrolls horizontally.

### Task 5: Verification

**Files:**
- Modify only files implicated by failed checks.

**Interfaces:**
- Consumes: completed landing.
- Produces: test, build, browser, and accessibility evidence.

- [ ] Run `pnpm test`, `pnpm lint`, and `pnpm build`.
- [ ] Open `http://localhost:3001`, capture 1440px and 375px screenshots, and inspect the full page.
- [ ] Verify the CTA opens `/experience/hadrian`, keyboard focus is visible, WebGL fallback copy remains, and reduced motion disables scrub choreography.
- [ ] Run the UI/UX Pro Max animation/accessibility validation search and the Impeccable detector; fix actionable findings.
