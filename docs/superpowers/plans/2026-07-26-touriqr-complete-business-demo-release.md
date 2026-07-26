# TouriQR Complete Business Demo Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver and publish one branded, Antalya-wide hotel sales landing and complete account-free guest demo from dynamic QR through onboarding, static-AI planning, simple/3D route, contextual recommendations, completion, and feedback.

**Architecture:** Establish shared brand assets/tokens and a typed public route-context contract first. Then implement the B2B landing/QR, onboarding, and route experience as isolated consumers of that contract. Finish with a single integrated verification and GitHub release to the empty `hakanurtimur/touri-qr` repository.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS Modules, React Three Fiber, Drei, Three.js, GSAP, QRCode, Vitest, localStorage.

## Global Constraints

- Preserve the current cinematic landing composition and photography.
- Use only official logo files from `/Users/admin/Documents/logo-gen/touriqr-exports 2`; never recolor, distort, rearrange, or under-size them.
- Antalya is the product scope; Kaleiçi is the only ready, clickable, and measurable pilot.
- Every AI surface says `Statik AI simülasyonu` or `TouriQR AI rota simülasyonu`; do not imply a live model.
- No live demand, GPS movement, personal profiling, partner, booking, reservation, inventory, revenue, or legal-certification claims.
- Guest onboarding remains account-free.
- The whole route remains usable without WebGL.
- All controls are at least 44px, keyboard operable, contrast-safe, responsive at 375/768/1024/1440, and respect reduced motion.
- Do not add Supabase, OpenAI, authentication, or a remote analytics service in this release.
- Do not stage or commit tooling output, `.next`, `.claude`, `.idea`, Playwright output, temporary SDD workspaces, or creative-production output.

---

### Task 1: Shared Brand Foundation and Route Context Contract

**Files:**
- Copy to: `apps/web/public/brand/*.svg`
- Replace: `apps/web/src/app/favicon.ico`
- Create: `apps/web/src/components/brand/TouriQRLogo.tsx`
- Create: `apps/web/src/components/brand/TouriQRLogo.test.tsx`
- Create: `apps/web/src/features/route/route-experience-query.ts`
- Create: `apps/web/src/features/route/route-experience-query.test.ts`
- Modify: `apps/web/src/app/globals.css`
- Modify: `apps/web/src/app/layout.tsx`

**Interfaces:**
- Produces `TouriQRLogo({ surface, compact?, className? })`, where `surface` is `"dark" | "light"`.
- Produces `ExperienceMode = "simple" | "3d"`.
- Produces `ExperienceBudget = "economic" | "balanced" | "comfortable"`.
- Produces `RouteExperienceContext` with `mode`, `foodInterest`, `budget`, `from`, and `returnToHotel`.
- Produces `parseRouteExperienceContext(searchParams)` and `serializeRouteExperienceContext(context)`.

- [ ] **Step 1: Write brand and query-contract tests**

Assert that the logo component selects:

```tsx
expect(renderLogo("dark")).toContain(
  "/brand/touriqr-logo-horizontal-primary-dark.svg",
);
expect(renderLogo("light")).toContain(
  "/brand/touriqr-logo-horizontal-primary-light.svg",
);
```

Assert parsing defaults:

```ts
expect(parseRouteExperienceContext({})).toEqual({
  mode: "3d",
  foodInterest: true,
  budget: "balanced",
  from: "demo-hotel",
  returnToHotel: true,
});
```

Assert invalid values safely fall back and serialization emits exactly
`mode`, `food`, `budget`, `from`, and `return`.

- [ ] **Step 2: Run focused tests and verify RED**

```bash
pnpm test -- TouriQRLogo.test.tsx route-experience-query.test.ts
```

Expected: missing modules.

- [ ] **Step 3: Copy official assets and implement the shared component**

Use the supplied dark/light horizontal SVGs, primary icon, light app icon, and
favicon files. Render the horizontal lockup with explicit intrinsic dimensions,
descriptive alt text, and a minimum rendered width of 120px.

- [ ] **Step 4: Implement the public query contract**

Use pure functions with no browser globals. Accept `string | string[] |
undefined` values from Next.js search params, normalize them, and serialize
with `URLSearchParams`.

- [ ] **Step 5: Add global brand/font tokens**

Add `--tq-ink`, `--tq-limestone`, `--tq-coral`, `--tq-sea`, `--tq-cyan`,
`--tq-gold`, and `--tq-focus`. Load Manrope and Bodoni Moda at the root with
`next/font/google` variables while preserving the landing's existing Archivo
variable.

- [ ] **Step 6: Verify**

```bash
pnpm test -- TouriQRLogo.test.tsx route-experience-query.test.ts
pnpm lint
```

---

### Task 2: B2B Landing, Official Logos, and Origin-Aware Demo QR

**Files:**
- Create: `apps/web/src/features/landing/demo-qr.ts`
- Create: `apps/web/src/features/landing/demo-qr.test.ts`
- Create: `apps/web/src/app/api/demo-qr/route.ts`
- Modify: `apps/web/package.json`
- Modify: `apps/web/pnpm-lock.yaml`
- Modify: `apps/web/src/features/landing/landing-content.ts`
- Modify: `apps/web/src/features/landing/landing-content.test.ts`
- Modify: `apps/web/src/features/landing/HeroSection.tsx`
- Modify: `apps/web/src/features/landing/HeroSection.test.tsx`
- Modify: `apps/web/src/features/landing/AntalyaShowcaseSection.tsx`
- Modify: `apps/web/src/features/landing/ExchangeSection.tsx`
- Modify: `apps/web/src/features/landing/RoutesSection.tsx`
- Modify: `apps/web/src/features/landing/KaleiciAtlasSection.tsx`
- Modify: `apps/web/src/features/landing/OperatorSignalsSection.tsx`
- Modify: `apps/web/src/features/landing/ClosingSection.tsx`
- Modify: `apps/web/src/features/landing/LandingPage.tsx`
- Modify: `apps/web/src/features/landing/*.module.css`
- Modify: `apps/web/src/app/page.tsx`
- Modify: `apps/web/src/features/landing/LandingPage.test.tsx`
- Modify: `apps/web/src/features/landing/LandingContentSections.test.tsx`

**Interfaces:**
- Consumes `TouriQRLogo`.
- Produces `getDemoOnboardingUrl(origin, source)` returning an absolute URL.
- Produces GET `/api/demo-qr`, an SVG QR for `{origin}/hotel/demo-hotel/plan?source=qr`.
- Preserves the existing landing section/motion component boundaries.

- [ ] **Step 1: Write failing copy, CTA, status, and QR tests**

Require:

```ts
expect(html).toContain("Misafir deneyimini Antalya’nın tamamına bağlayın.");
expect(html).toContain("Demo Admin Dashboardu");
expect(html).toContain("/dashboard/demo-hotel");
expect(html).toContain("/hotel/demo-hotel/plan?source=landing");
expect(html).toContain("/api/demo-qr");
expect(html).toContain("Kaleiçi hazır pilot");
```

Require exact Antalya status language and reject claims that every concept is
live. Assert:

```ts
expect(
  getDemoOnboardingUrl("https://touriqr.vercel.app", "qr"),
).toBe(
  "https://touriqr.vercel.app/hotel/demo-hotel/plan?source=qr",
);
```

- [ ] **Step 2: Run focused tests and verify RED**

```bash
pnpm test -- demo-qr.test.ts HeroSection.test.tsx LandingPage.test.tsx LandingContentSections.test.tsx
```

- [ ] **Step 3: Move `qrcode` to production dependencies and implement the route**

The route derives the origin from `request.nextUrl.origin`, generates SVG with
error-correction level `M`, margin `4`, ink `#071A20`, and limestone
`#F7F3EA`. Return `Content-Type: image/svg+xml` and a short public cache with
host-aware revalidation.

- [ ] **Step 4: Reframe landing content without changing the approved visual composition**

Apply the exact hierarchy and copy from the design spec. All prominent
business CTAs target `/dashboard/demo-hotel`; guest CTAs target onboarding.
Display the QR and a text fallback link together.

- [ ] **Step 5: Integrate official logos and update metadata**

Use dark-surface logo in header/footer/hero. Update Organization/WebSite schema,
Open Graph, title, and description for hotel intelligence and the Antalya-wide
platform while naming Kaleiçi as the ready pilot.

- [ ] **Step 6: Verify**

```bash
pnpm test -- demo-qr.test.ts HeroSection.test.tsx LandingPage.test.tsx LandingContentSections.test.tsx landing-content.test.ts
pnpm lint
```

---

### Task 3: Landing-Styled Onboarding and Static-AI Route Context

**Files:**
- Modify: `apps/web/src/features/onboarding/onboarding-types.ts`
- Modify: `apps/web/src/features/onboarding/onboarding-content.ts`
- Modify: `apps/web/src/features/onboarding/onboarding-machine.ts`
- Modify: `apps/web/src/features/onboarding/onboarding-machine.test.ts`
- Modify: `apps/web/src/features/onboarding/route-planner.ts`
- Modify: `apps/web/src/features/onboarding/route-planner.test.ts`
- Modify: `apps/web/src/features/onboarding/OnboardingExperience.tsx`
- Modify: `apps/web/src/features/onboarding/OnboardingExperience.test.tsx`
- Modify: `apps/web/src/features/onboarding/OnboardingView.tsx`
- Modify: `apps/web/src/features/onboarding/OnboardingView.test.tsx`
- Modify: `apps/web/src/features/onboarding/onboarding.module.css`

**Interfaces:**
- Consumes `TouriQRLogo`, `ExperienceMode`, and query serialization.
- Adds `experienceMode: ExperienceMode` to `OnboardingAnswers`.
- Generates an experience URL carrying exact `plan`, `mode`, `food`, `budget`,
  `from`, and `return` keys.
- Keeps existing route selection priority and adds context explanation.

- [ ] **Step 1: Write failing mode and URL tests**

```ts
expect(INITIAL_ONBOARDING_ANSWERS.experienceMode).toBe("3d");
expect(plan.experienceHref).toContain("mode=simple");
expect(plan.experienceHref).toContain("food=yes");
expect(plan.experienceHref).toContain("budget=economic");
```

Render tests require `Hafif rota`, `3B sürükleyici`, official light-surface
logo, `TouriQR AI rota simülasyonu`, and `Hesap gerekmez`.

- [ ] **Step 2: Run onboarding tests and verify RED**

```bash
pnpm test -- onboarding-machine.test.ts route-planner.test.ts OnboardingExperience.test.tsx OnboardingView.test.tsx
```

- [ ] **Step 3: Add the presentation choice to the existing progressive flow**

Place it immediately before generation. A selected card is keyboard-visible,
has a 44px target, and explains WebGL/data trade-offs without technical jargon.

- [ ] **Step 4: Derive public context deterministically**

`foodInterest` is false only when `no-food` is selected without
`local-food`; otherwise it is true when local-food interest or an eligible
food preference exists. Map `premium` to `comfortable`, retain `economic` and
`balanced`, and map custom budget to `balanced` for the public demo URL.

- [ ] **Step 5: Restyle onboarding from shared landing tokens**

Retain progressive disclosure and current validation. Replace placeholder
wordmarks, warm-red-only styling, and fallback fonts with official brand/logo,
ink/limestone/coral/sea tokens, consistent pills, focus rings, and reduced
motion.

- [ ] **Step 6: Verify**

```bash
pnpm test -- onboarding-machine.test.ts route-planner.test.ts OnboardingExperience.test.tsx OnboardingView.test.tsx
pnpm lint
```

---

### Task 4: Dual-Mode Route, Contextual Recommendations, Completion Integrity, and Feedback

**Files:**
- Modify: `apps/web/src/app/experience/kaleici/page.tsx`
- Modify: `apps/web/src/features/route/RouteExperienceClient.tsx`
- Modify: `apps/web/src/features/route/RouteExperience.tsx`
- Modify: `apps/web/src/features/route/RouteExperienceView.tsx`
- Modify: `apps/web/src/features/route/RouteExperienceView.test.tsx`
- Modify: `apps/web/src/features/route/route-machine.ts`
- Modify: `apps/web/src/features/route/route-machine.test.ts`
- Create: `apps/web/src/features/route/SimpleRouteScene.tsx`
- Create: `apps/web/src/features/route/SimpleRouteScene.test.tsx`
- Create: `apps/web/src/features/route/route-feedback.ts`
- Create: `apps/web/src/features/route/route-feedback.test.ts`
- Create: `apps/web/src/features/route/RouteFeedbackPanel.tsx`
- Create: `apps/web/src/features/route/RouteFeedbackPanel.test.tsx`
- Modify: `apps/web/src/features/recommendations/static-recommendations.ts`
- Modify: `apps/web/src/features/recommendations/static-recommendations.test.ts`
- Modify: `apps/web/src/features/recommendations/ContextualRecommendationCard.tsx`
- Modify: `apps/web/src/features/recommendations/recommendation-card.module.css`
- Modify: `apps/web/src/features/route/route-experience.module.css`

**Interfaces:**
- Consumes `RouteExperienceContext`.
- Adds `mode` and `context` props to the route client/experience.
- Produces a non-WebGL `SimpleRouteScene`.
- Produces typed `RouteFeedbackRecord`, `validateRouteFeedback`, and
  `saveRouteFeedback(storage, record)`.
- Contextual recommendations accept food interest and budget.

- [ ] **Step 1: Write failing dual-mode, gating, recommendation, and feedback tests**

Require:

```ts
expect(simpleHtml).toContain('data-experience-mode="simple"');
expect(simpleHtml).not.toContain("<canvas");
expect(threeDHtml).toContain('data-experience-mode="3d"');
```

Reducer tests prove final `NEXT` cannot enter `complete` until all indexes have
been visited. Recommendation tests prove `foodInterest: false` suppresses the
city card and budget changes its reason/duration. Feedback tests require a
rating, cap comments at 280 characters, and survive storage exceptions.

- [ ] **Step 2: Run focused tests and verify RED**

```bash
pnpm test -- route-machine.test.ts SimpleRouteScene.test.tsx static-recommendations.test.ts route-feedback.test.ts RouteFeedbackPanel.test.tsx RouteExperienceView.test.tsx
```

- [ ] **Step 3: Parse context at the page boundary and render the selected mode**

The page parses all search params once. In 3D mode render the current
`RouteScene`; in simple mode render `SimpleRouteScene` with stop number, route
progress, location name, and a restrained cartographic illustration. The
existing scene error boundary offers `Hafif rotayla devam et`.

- [ ] **Step 4: Enforce completion integrity**

At the last stop, if unvisited indexes remain, keep phase `explore`, focus the
first missing stop, and expose a polite notice listing remaining count. Only a
route with every required index may enter `complete`.

- [ ] **Step 5: Make recommendations contextual and honest**

City recommendation variants:

- economic: short local bakery/market-style break, `Yaklaşık +20 dk`;
- balanced: current local-flavour break, `Yaklaşık +35 dk`;
- comfortable: terrace/rest stop, `Yaklaşık +50 dk`.

All remain `Planına eklenen demo önerisi`, never a booking. Hotel return card
appears only when requested.

- [ ] **Step 6: Add feedback after completion**

Use a real `form`, five labelled rating buttons, optional textarea,
`aria-live` confirmation, and localStorage key
`touriqr:route-feedback:v1`. Disable submit until a rating is selected.
Storage failure still confirms `Demo geri bildirimin alındı; bu cihazda
saklanamadı.`

- [ ] **Step 7: Align route styling and logos**

Use dark-surface official logo, shared tokens, 44px controls, a simple-mode
layout that works at 375px, and reduced-motion fallbacks. Hide/reset 3D-only
controls in simple mode.

- [ ] **Step 8: Verify**

```bash
pnpm test -- route-machine.test.ts SimpleRouteScene.test.tsx static-recommendations.test.ts route-feedback.test.ts RouteFeedbackPanel.test.tsx RouteExperienceView.test.tsx
pnpm lint
```

---

### Task 5: Dashboard Brand Alignment, Documentation, Vercel Readiness, and Release

**Files:**
- Modify: `apps/web/src/features/dashboard/BusinessDashboard.tsx`
- Modify: `apps/web/src/features/dashboard/BusinessDashboard.test.tsx`
- Modify: `apps/web/src/features/dashboard/dashboard.module.css`
- Modify: `apps/web/README.md`
- Create: `apps/web/.env.example`
- Create: `apps/web/vercel.json`
- Modify: `PRODUCT.md`
- Modify: `DESIGN.md`
- Modify: `design-system/touriqr/MASTER.md`
- Modify: `design-system/touriqr/pages/landing.md`
- Modify: `.gitignore`

**Interfaces:**
- Consumes `TouriQRLogo`.
- Documents Vercel Root Directory `apps/web`, Node 22, and optional
  `NEXT_PUBLIC_SITE_URL`.
- Produces a deploy-ready repository and release verification record.

- [ ] **Step 1: Write dashboard brand assertions**

Require the official light-surface or dark-surface logo path, guest demo link,
and existing Antalya/Kaleiçi truth labels. Do not change dashboard fixtures or
invent feedback metrics.

- [ ] **Step 2: Align dashboard branding**

Replace text-only wordmarks and map its coral/focus tokens to shared TouriQR
tokens. Preserve its current information architecture, chart behavior, and
responsive layout.

- [ ] **Step 3: Update documentation and deploy configuration**

README documents:

- local install/run/test/build;
- routes `/`, `/hotel/demo-hotel/plan`, `/experience/kaleici`,
  `/dashboard/demo-hotel`;
- static AI and local feedback disclosures;
- Vercel Root Directory `apps/web`, Node 22, optional site URL env.

`vercel.json` contains `{ "framework": "nextjs" }`.

- [ ] **Step 4: Strengthen ignore rules**

Ignore `.claude/`, `.idea/`, `.playwright-cli/`, `output/playwright/`,
`output/creative-production/`, and `.superpowers/sdd/` while preserving
source documentation, runtime images, GLBs, and brand files.

- [ ] **Step 5: Run full automated verification**

```bash
pnpm test
pnpm lint
pnpm run check:glb
pnpm build
```

Expected: zero test/lint/build errors and all six runtime GLBs present.

- [ ] **Step 6: Run browser validation**

At 1440×900 and 375×812 complete:

1. business landing → dashboard;
2. QR target → onboarding;
3. onboarding → simple route → all stops → recommendation → feedback;
4. onboarding → 3D route → real model;
5. dashboard.

Check horizontal overflow, console errors, QR target, mode query, feedback
confirmation, official logos, and all truth labels.

- [ ] **Step 7: Review release scope**

```bash
git status --short
git diff --check
git diff --stat
```

Exclude temporary/tool files and include all product source, required images,
six GLBs, official brand assets, tests, documentation, and Vercel config.

- [ ] **Step 8: Commit and publish**

After verification:

```bash
git add \
  .gitignore DESIGN.md PRODUCT.md \
  design-system/touriqr \
  docs/3d-gen docs/superpowers \
  scripts/3d-gen \
  apps/web/.gitignore apps/web/.env.example apps/web/vercel.json \
  apps/web/AGENTS.md apps/web/CLAUDE.md apps/web/README.md \
  apps/web/eslint.config.mjs apps/web/next.config.ts \
  apps/web/package.json apps/web/pnpm-lock.yaml apps/web/tsconfig.json \
  apps/web/vitest.config.mts \
  apps/web/public apps/web/scripts apps/web/src
git commit -m "feat: ship TouriQR hotel intelligence demo"
git remote add origin git@github.com:hakanurtimur/touri-qr.git
git push -u origin codex/3d-gen-prompts:main
```

If `origin` exists by release time, verify it matches the exact SSH URL before
pushing. Do not open a PR because the user requested a deployable `main` and
the remote repository is empty.
