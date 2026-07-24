# TouriQR Hero Visual Direction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a user-approved, implementation-ready visual design specification for the new TouriQR hero before any production hero code is changed.

**Architecture:** Treat the approved two-layer content specification as the immutable source of truth. Explore three materially different hero compositions against the same copy and product evidence, select one with the user, then document its desktop/mobile layout, visual system, product cue, motion, accessibility, and performance behavior. The approved visual specification becomes the input to a separate code implementation plan.

**Tech Stack:** Markdown design specification, existing Next.js 16 and React 19 landing context, CSS Modules, real Antalya photography, optional GSAP motion after approval, and the existing browser-based TouriQR product experience.

## Global Constraints

- Do not change production landing code during this plan.
- The hero must explain TouriQR as an expandable cultural-experience platform; Kaleiçi is the first live proof, not the product boundary.
- Preserve the exact approved hero copy, proof labels, and CTA labels.
- Use real Antalya/Kaleiçi photography as the primary place evidence.
- Show a restrained QR or mobile-browser product cue; do not imply that visitors need an app or account.
- Do not use fictional metrics, testimonials, partner logos, operational destinations, or unsupported product claims.
- Planned destinations must never appear live or clickable.
- Maintain one semantic `h1`, visible focus states, readable contrast, native scrolling, reduced-motion behavior, and a complete non-animated composition.
- Do not use generic neon AI imagery, floating glass-card clutter, or a cinematic intro that delays product comprehension.
- Do not add Three.js/WebGL to the new hero unless the approved visual specification demonstrates that it materially improves product understanding.

---

### Task 1: Establish the immutable hero brief

**Files:**
- Read: `docs/superpowers/specs/2026-07-25-touriqr-two-layer-landing-content-design.md`
- Read: `docs/superpowers/specs/2026-07-25-strengthened-antalya-editorial-hero-design.md`
- Read: `apps/web/src/features/landing/LandingPage.tsx`
- Read: `apps/web/src/features/landing/landing-content.ts`
- Read: `apps/web/src/features/landing/landing.module.css`
- Create: `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`

**Interfaces:**
- Consumes: approved content architecture and the current landing implementation as context only.
- Produces: the opening “Immutable Brief” and “Current-State Diagnosis” sections of the new visual specification.

- [ ] Copy the exact hero eyebrow, headline, product explanation, access proof, live proof, CTAs, and support line from the approved content specification.
- [ ] Record the required visual evidence: Hadrian Kapısı, `Kaleiçi · Canlı rota`, `M.S. 130`, `Pamphylia`, coordinates, and a restrained QR/mobile-browser cue.
- [ ] Audit the current hero at desktop and mobile widths and list only evidence-backed weaknesses in hierarchy, product clarity, composition, typography, image treatment, and CTA prominence.
- [ ] State which parts of the existing hero may be reused as raw assets and which composition decisions are explicitly not inherited.
- [ ] Verify that the draft does not redefine approved copy:

```bash
rg -n "Şehri okut|Hikâyenin içine gir|Uygulama yok|Hesap yok|QR ile anında açılır|İlk canlı deneyim · Kaleiçi, Antalya" \
  docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md
```

Expected: every approved proof phrase appears in the new specification.

### Task 2: Develop three distinct visual directions

**Files:**
- Modify: `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`
- Reference only: `apps/web/public/images/`

**Interfaces:**
- Consumes: the immutable brief.
- Produces: three comparable visual directions using identical content and evidence.

- [ ] Define three genuinely different compositions rather than color variations:
  - `Editorial Artifact`: warm editorial field, monumental real architecture crop, product evidence treated as archival annotation.
  - `Mediterranean Signal`: place-led split composition where a QR-to-browser signal visibly connects the physical stop to the digital journey.
  - `Living Archive`: immersive real photograph with a disciplined editorial interface layer that reveals route, era, and location context.
- [ ] For each direction, specify desktop composition, mobile stacking order, typography behavior, image crop, product cue, CTA placement, motion concept, reduced-motion state, and principal tradeoff.
- [ ] Score each direction from 1–5 against first-five-second comprehension, emotional place quality, product differentiation, mobile resilience, implementation risk, and future-destination extensibility.
- [ ] Recommend one direction with explicit reasoning tied to the approved landing narrative.
- [ ] Exclude visual directions that depend on unsupported assets, fake app screens, unreadable text over photography, or hidden product explanation.

### Task 3: Present the direction decision and stop for approval

**Files:**
- Read: `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`
- Modify after feedback: `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`

**Interfaces:**
- Produces: one user-selected hero direction or a clearly defined hybrid of named parts.

- [ ] Present the three directions in concise language with the recommendation first.
- [ ] If visual comparison would materially improve the decision, create one labeled three-up concept board; do not present it as a final production mockup.
- [ ] Ask the user to approve one direction or explicitly name the elements to combine.
- [ ] Stop here until the user approves the direction. Do not edit production landing files.

### Task 4: Convert the selected direction into an implementation-ready specification

**Files:**
- Modify: `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`

**Interfaces:**
- Consumes: the user's direction decision.
- Produces: the final visual source of truth for implementation.

- [ ] Remove rejected explorations from the normative part of the document while preserving a short decision record.
- [ ] Define the exact desktop grid, maximum content widths, hero height behavior, text/image balance, and layer order.
- [ ] Define the exact mobile content sequence:
  1. eyebrow,
  2. headline,
  3. product explanation,
  4. access proof,
  5. primary action,
  6. live Kaleiçi proof,
  7. secondary action,
  8. support line,
  9. live-pilot visual evidence and QR-to-browser cue.
- [ ] Preserve the approved 375×812 first-frame budget: complete copy and
  actions remain untruncated while at least 180 px of authentic Hadrian Kapısı
  photography and the physical-stop → QR → browser relationship are visible
  before scrolling.
- [ ] Define named design tokens for background, foreground, accent, muted text, lines, surfaces, shadows, spacing, radii, and type scale.
- [ ] Define photography art direction, required source/credit metadata, desktop/mobile crops, focal point, and fallback behavior.
- [ ] Define the QR/mobile-browser cue with enough specificity to implement it without inventing a fake native application.
- [ ] Define entrance and scroll motion as progressive enhancement, including durations, easing, trigger conditions, and the `prefers-reduced-motion` result.
- [ ] Define breakpoint behavior at 375px, 768px, 1024px, and 1440px.
- [ ] Define accessibility and performance acceptance criteria: contrast, one `h1`, 44px targets, keyboard order, no horizontal overflow, meaningful image alternative, no critical copy rendered only in canvas, and a stable first paint.
- [ ] Run a self-review against every global constraint and mark the design specification `Status: Approved visual direction` only after user approval.
- [ ] Commit the completed visual specification separately:

```bash
git add docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md
git commit -m "docs: define TouriQR hero visual direction"
```

### Task 5: Prepare the production implementation plan

**Files:**
- Create after visual approval: `docs/superpowers/plans/2026-07-25-touriqr-hero-implementation.md`

**Interfaces:**
- Consumes: the approved content and hero visual specifications.
- Produces: a code-level TDD implementation plan with exact files, tests, commands, browser verification, and commit boundaries.

- [ ] Inspect the final approved visual specification and the current dirty worktree before naming code changes.
- [ ] Separate pre-existing landing edits from the hero work; do not discard or silently overwrite them.
- [ ] Map the selected design to exact React, content, CSS, image, and optional motion files.
- [ ] Define failing content/markup tests before implementation steps.
- [ ] Define desktop/mobile/reduced-motion browser checks and screenshot evidence.
- [ ] End the plan with focused tests, full tests, lint, build, accessibility review, and visual comparison against the approved direction.
