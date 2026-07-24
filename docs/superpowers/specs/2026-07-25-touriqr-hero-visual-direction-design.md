# TouriQR Hero Visual Direction Design

Date: 2026-07-25  
Status: Immutable brief established

## Immutable Brief

### Source of Truth

The approved two-layer landing content specification is the sole source of
truth for hero copy, hierarchy, and calls to action. It supersedes
`PRODUCT.md`, `DESIGN.md`, the strengthened Antalya editorial hero
specification, and all older hero documents in those areas.

The hero must answer four questions within the first viewport:

1. What is TouriQR?
2. How does it work?
3. What does the visitor receive?
4. Is there a working example?

Kaleiçi is the first live proof of the platform, not the boundary of the
product.

### Approved Hero Copy

All interface copy below is immutable and must appear exactly as written.

- Eyebrow: `TouriQR · QR tabanlı kültürel keşif platformu`
- Headline, on two lines:

  `Şehri okut.`

  `Hikâyenin içine gir.`

- Product explanation:

  `TouriQR; kültürel durakları QR ile açılan 3B hikâyelere, ilgiye göre
  seçilebilen rotalara ve bulunduğun yeri bilen yapay zekâ rehberine dönüştürür.`

- Access proof:
  - `Uygulama yok`
  - `Hesap yok`
  - `QR ile anında açılır`
- Live proof: `İlk canlı deneyim · Kaleiçi, Antalya`
- Primary CTA: `Kaleiçi deneyimini aç`
- Secondary CTA: `Platform nasıl çalışır?`
- CTA support line: `Telefon kamerası yeterli.`

No visual treatment may shorten, paraphrase, replace, or subordinate this copy.

### Required Visual Evidence

The primary place evidence must be an authentic, licensed photograph of real
Antalya/Kaleiçi—not an illustration, generated image, 3D render, or stylized
place reconstruction. Its landmark subject must be Hadrian Kapısı. Supporting
graphic treatments may clarify the interface, but they must not replace or
misrepresent this real-world photographic evidence.

The hero visual must carry all of the following real evidence:

- Hadrian Kapısı as the identified live-pilot landmark.
- `Kaleiçi · Canlı rota`.
- `M.S. 130`.
- `Pamphylia`.
- The geographic coordinates `36.89° N` and `30.70° E`.
- A restrained QR or mobile-browser interaction cue that makes the
  scan-to-browser mechanism visible without becoming a decorative device or a
  dominant product mockup.

The image, historical metadata, and interaction cue support the approved copy;
they do not replace the product explanation. The first viewport must make both
the cultural place and the browser-based product legible.

### Immutable Hierarchy

On desktop, the approved eyebrow, headline, product explanation, access proof,
live proof, calls to action, and support line must remain the primary reading
sequence. Place identity and historical evidence are secondary, and no
destination navigation may compete with that sequence in the first frame.

On mobile, the first seven items below are a binding, exact reading order. They
must not be combined, swapped, or displaced by support content, image
evidence, navigation, or motion:

1. Eyebrow.
2. Headline.
3. Product explanation.
4. Access proof.
5. Primary CTA.
6. Live proof.
7. Secondary CTA.

The CTA support line, then Hadrian Kapısı photographic evidence and the
restrained QR or mobile-browser cue, follow those seven items. They may not
reorder any of them.

The access proof, primary CTA, live proof, and secondary CTA must remain
visible within the first mobile viewport.

### Binding Experience Guardrails

- Use exactly one semantic `h1` for the approved hero headline; decorative
  place labels and oversized display type must not create additional page-level
  headings.
- Every interactive control must have a clearly visible keyboard focus state.
- All text and interactive states must meet WCAG AA readable contrast against
  their rendered backgrounds, including photographic overlays.
- Preserve native browser scroll; do not introduce scroll-jacking or input
  interception that changes expected scrolling behavior.
- When `prefers-reduced-motion: reduce` is active, present a complete static
  composition with all essential copy, calls to action, and evidence visible;
  motion may not be required to understand the product or reach an action.
- Do not use Three.js, WebGL, or an equivalent real-time 3D runtime unless the
  approved visual direction demonstrates that it adds material
  product-understanding value beyond a photographic and HTML/CSS composition.

### Reuse Boundary

The current landing may be reused only as raw source material:

- Licensed photographs and their existing credits.
- Hadrian Kapısı as the identified landmark.
- The existing `Hadrian Kapısı` and `Kaleiçi · Canlı rota` caption content.
- Existing coordinates and historical metadata.
- Semantic HTML, accessibility foundations, and current CTA routes.

The following decisions are explicitly not inherited:

- Legacy hero copy.
- The giant `ANTALYA` city word.
- The four-destination chapter rail.
- The current split composition or responsive ordering.
- The current entrance behavior and motion choreography.

## Current-State Diagnosis

This diagnosis is limited to browser evidence observed at 1440×900 desktop and
375×812 mobile widths.

### Hierarchy

- At 1440×900, the hero still presents the legacy headline and promise instead
  of the approved copy. The oversized, clipped `ANTALYA` word competes with the
  semantic headline, while the destination rail crowds the first fold.
- At 375×812, `ANTALYA` and the photograph appear before the headline. This
  reverses the approved copy-first order and delays the product explanation.

### Product Clarity

- The desktop first frame has no visible QR or mobile-browser cue, so the
  scan-to-browser interaction is not visually demonstrated.
- The desktop product signals render as malformed concatenations—`01QR`,
  `023B`, and `03AI`—instead of legible product evidence.
- `M.S. 130` and `Pamphylia` exist in the DOM but are not visually legible in
  the desktop first frame.
- On mobile, concatenated signal labels remain difficult to parse, and the
  access proof is below the first viewport.

### Composition

- On desktop, the oversized city word, split photo stage, and destination rail
  create several competing focal areas around the headline.
- On mobile, placing the city word and photograph before the copy consumes the
  opening viewport and prevents the approved information sequence from
  reading as one coherent hero.

### Typography

- The scale and clipping of `ANTALYA` give place identity greater visual weight
  than the product headline.
- Signal numbers and labels lack enough visual separation, producing the
  observed `01QR`, `023B`, and `03AI` concatenations.
- The historical labels `M.S. 130` and `Pamphylia` are present but too visually
  weak to function as readable museum-label evidence in the desktop first
  frame.

### Image Treatment

- The desktop Hadrian Kapısı photograph is a busy, high-saturation midday
  image. Foreground flowers and a yellow vehicle add competing color and
  detail, weakening both the landmark reading and the copy hierarchy.
- The current image treatment provides cultural atmosphere but does not
  supply the missing QR or browser-based product explanation.

### CTA Prominence

- At 375×812, both calls to action and the access proof fall below the first
  viewport, so the user cannot immediately see how to enter the live
  experience or verify that no app or account is required.
- At desktop width, the crowded fold and competing destination rail dilute the
  primary action's prominence even though the action is present.
