# TouriQR Museum Editorial Foundation

Date: 2026-07-24  
Status: Approved direction; pending written-spec review

## Goal

Replace the landing page's dark technology-demo identity with a contemporary museum-editorial system built around vermilion, warm paper white, near-black type, disciplined rules, and a large tactile 3D monument.

This phase covers the global visual foundation and the first landing section only. Later sections will be redesigned and approved one at a time.

## Product Message

TouriQR is an Antalya-wide, account-free QR, 3D, and AI tourism experience platform.

Kaleiçi is not the product boundary. It is the first modeled and working pilot used to prove how TouriQR can expand across Antalya.

Every landing message follows this hierarchy:

1. Antalya-wide platform promise.
2. Account-free QR-to-browser experience.
3. Kaleiçi as the first modeled live pilot.
4. Expansion to other Antalya districts, landmarks, and partner experiences.

## Global Visual Tokens

The new tokens are declared globally with a `--touriqr-*` namespace. They do not replace the existing Hadrian experience tokens yet, because `/experience/hadrian` remains a dark immersive scene until it receives its own review.

| Token | Value | Role |
| --- | --- | --- |
| `--touriqr-paper` | `#FFF8EE` | Primary landing surface |
| `--touriqr-red` | `#E5483A` | Brand field and primary action |
| `--touriqr-red-deep` | `#B92B22` | Pressed and dark-red state |
| `--touriqr-ink` | `#171412` | Primary text and structural contrast |
| `--touriqr-muted` | `#685F57` | Secondary copy on paper |
| `--touriqr-line` | `#D8CEC2` | Rules, dividers, and registration marks |
| `--touriqr-stone` | `#C9A77C` | Monument and heritage material cue |
| `--touriqr-focus` | `#171412` | Default keyboard focus ring |

The landing uses flat red and paper color planes. It does not use dark navy, cyan neon, gold accents, glassmorphism, decorative gradients, or generic rounded SaaS cards.

## Typography

No new font dependency is required.

- Display: the existing `Bodoni Moda` variable is retained and used more decisively.
- Interface and body: the existing `Manrope` variable remains the sans-serif system.
- Hero display: `clamp(3.75rem, 7.5vw, 7.75rem)`, weight `500`, line-height `0.9`, tracking no tighter than `-0.035em`.
- Section display: fluid scale below the hero, using the same display family.
- Body: at least `1rem`, line-height `1.6`, maximum readable measure `62ch`.
- Navigation and labels: Manrope `600–800`.
- Geographic and exhibit labels may use uppercase with `0.12–0.16em` tracking, but ordinary section eyebrows remain sentence case.

Turkish characters must render correctly. Text wrapping is art-directed with explicit layout constraints rather than inserting presentational line-break elements into the content data.

## Hero Content

### Required copy

- Platform label: `Antalya · Dijital keşif platformu`
- Headline: `Antalya'yı okut. Hikâyenin içine gir.`
- Supporting promise: `Antalya'nın kültürel duraklarında QR'ı okut; hesap açmadan 3B hikâyeleri keşfet, ilgine göre rotanı seç. İlk modellenen deneyim Kaleiçi'nde.`
- Primary action: `Rotayı keşfet`
- Secondary action: `Nasıl çalışır?`
- Pilot exhibit label: `01 / İlk canlı pilot`
- Pilot name: `Kaleiçi`
- Pilot explanation: `Kaleiçi, TouriQR'ın Antalya geneline yayılabilen deneyim modelinin ilk çalışan örneği.`

The copy must never imply that TouriQR only serves Kaleiçi or that every Antalya experience is already modeled.

## Hero Composition

The first viewport uses a bold asymmetric museum grid:

- A warm-paper field carries the Antalya-wide headline and actions.
- A vermilion field creates the dominant brand gesture.
- The Hadrian Gate model crosses the boundary between both fields and is cropped at a monumental scale.
- The monument is evidence of the first pilot, not the product headline.
- A restrained exhibit index and one thin rule provide museum context.
- The navigation remains minimal and uses one primary action.

Desktop keeps a full-viewport cinematic composition. Mobile stacks the message first, gives the primary CTA full usable width, and places the monument behind or below the copy without reducing legibility.

## Motion and 3D

The existing R3F loading, WebGL failure, context-loss recovery, reduced-motion behavior, and semantic fallback remain intact.

- Keep one dynamically imported Canvas.
- Keep one desktop hero pin maximum.
- Keep native document scrolling.
- Continue using transform and opacity for motion.
- Replace the dark atmospheric reveal with a flat-field editorial transition.
- The model may move across the red/paper boundary, but copy remains readable and actionable at every scroll state.
- Reduced motion renders the final composed state immediately.

## Migration Boundary

This phase changes:

- global `--touriqr-*` tokens;
- landing typography aliases and scale;
- Antalya-wide hero copy;
- hero colors, layout, navigation treatment, and model presentation.

This phase does not redesign:

- platform statement;
- route comparison;
- landmark atlas;
- scan/explore/continue;
- operator capability;
- closing section;
- `/experience/hadrian`.

Those surfaces retain compatibility styling until they are reviewed section by section. New global tokens are available to them, but they are not blindly recolored.

## Accessibility and Quality Gates

- Paper/ink and red/ink combinations must meet WCAG 2.2 AA for normal text. Paper on red is reserved for large display text and decorative exhibit numerals, where the large-text threshold applies.
- Keyboard focus uses a 3px visible ring with sufficient offset on both red and paper.
- All actions remain at least 44 by 44 CSS pixels.
- The page has no horizontal overflow at 375, 768, 1024, or 1440 pixels.
- JavaScript-disabled and WebGL-failed states retain the headline, supporting promise, and actions.
- No invented metrics, ratings, testimonials, partners, or availability claims appear.

## Acceptance Criteria

1. The first viewport visibly leads with Antalya, not Kaleiçi.
2. Kaleiçi is labeled only as the first modeled live pilot.
3. The landing hero matches the approved red, warm-white, and near-black Museum Editorial direction.
4. Bodoni Moda and Manrope form a clear editorial/interface hierarchy.
5. Existing Hadrian experience styling and WebGL lifecycle remain functional.
6. Later landing sections remain usable while awaiting their individual redesigns.
7. Tests, lint, typecheck, build, desktop/mobile screenshots, keyboard checks, reduced-motion checks, and failure fallbacks pass.
