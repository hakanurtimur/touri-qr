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

### Shared Mobile First-Frame Budget

Every direction must prove the cultural place and the browser-delivery
mechanism in a 375×812 CSS-pixel viewport at initial scroll position. The
binding mobile order remains unchanged: support content may follow the seven
items only after the secondary CTA, but it must not push all visual evidence
below the fold. This is a layout acceptance criterion, not permission to
shorten, hide, truncate, or defer approved copy.

- Reserve no more than 48 px for the mobile header and use 16–20 px side
  gutters (335–343 px usable content width).
- From the top of the hero content through the bottom of the support line,
  use no more than 480 px. Within that cap: the eyebrow and support line each
  occupy one 20 px line box; the two-line `h1` occupies no more than 76 px;
  the product explanation uses at most four 22 px lines at a minimum 16 px
  font size; the access proof uses no more than 44 px; the live proof uses one
  20 px line; each CTA is at least 44 px tall; and the combined remaining
  group gaps and top inset are at most 52 px.
- Begin the visual evidence within 8 px of the support line. In the remaining
  first-frame area, show at least 180 px of an authentic, recognizable
  Hadrian Kapısı photograph and a fully visible, legible relationship from a
  photographed physical-stop target through a QR mark to a recognizable
  browser endpoint. The target/QR/browser relationship may overlay the lower
  edge of the photo or occupy an immediately adjacent 56–72 px signal band;
  it may not rely on motion, hover, or a later scroll position.
- The complete evidence ledger, archive index, metadata, and product symbols
  may continue below that preview. At 375×812, acceptance requires the first
  visual preview and both endpoints of the QR-to-browser relationship to be
  visible before scrolling, while the approved copy remains complete,
  untruncated, and in its binding order. Body copy must not fall below 16 px,
  and CTA hit areas must not fall below 44 px.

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

## Direction Exploration — Awaiting User Decision

The following directions are comparable explorations, not approved or
normative designs. Each uses the exact approved copy, evidence, and hierarchy
from the immutable brief. No direction introduces a native-app screen, a
fictional product screen, or a destination beyond the live Kaleiçi proof.

All three share a limestone-white, near-black, and assertive red visual
language. Red must perform a specific job—marking the scan path, live state, or
historical annotation—rather than acting as a generic magazine accent. The
compositions are distinguished by spatial logic, not palette:

- `Editorial Artifact` pairs a monumental architectural fragment with an
  evidence ledger.
- `Mediterranean Signal` makes the physical-stop-to-browser transition the
  compositional spine.
- `Living Archive` makes the authentic place photograph the environment and
  reveals context through a disciplined interface layer.

In every direction, the product explanation remains a prominent text block
and is never delegated to icons, motion, or photography. The restrained
product cue uses a QR mark, recognizable browser chrome, and three simple
symbols—a dimensional form, route line, and contextual-guide marker—whose
meaning is supplied by the adjacent immutable product explanation. It does not
depict or promise an unsupported product interface.

The available `hadrian-gate.jpg` is authentic and licensed source material,
but it is not an ideal hero photograph. Its high-saturation midday treatment,
foreground flowers, small figures, and yellow vehicle compete with the
landmark. The crop requirements below therefore state honestly whether this
asset is usable or whether a stronger authentic, licensed photograph is a
production requirement. Any replacement must still depict the real Hadrian
Kapısı and carry source and credit metadata.

`Editorial Artifact` and `Living Archive` are conditional explorations: if
their required replacement photograph has not been sourced and verified when
the user makes the direction decision, they must be excluded from approval
rather than implemented with an invented or unsupported substitute.

### Direction A — Editorial Artifact

**Design premise.** Hadrian Kapısı is treated as a monumental cultural
artifact rather than a travel postcard. A warm paper field carries the
platform story, while a tall architectural crop and a precise evidence ledger
give the hero the authority of a contemporary museum object label. The result
should feel authored and cultural without borrowing the familiar conventions
of a fashion magazine cover.

**Desktop composition.** On a 12-column layout, the approved copy sequence
occupies columns 1–6. The photograph occupies columns 8–12 as a tall,
near-silhouette architectural fragment that breaks the top and bottom bounds
of an otherwise quiet field. Column 7 is a narrow red evidence ledger rather
than empty decoration. It aligns `Hadrian Kapısı`,
`Kaleiçi · Canlı rota`, `M.S. 130`, `Pamphylia`, `36.89° N`, and
`30.70° E` to points on the photograph with fine rules. The QR/browser cue
sits at the ledger's lower edge and reads left-to-right: landmark point, QR,
then browser outline. The ledger is secondary to the copy block and never
crosses it.

**Mobile stacking order.** The layout becomes a single paper column and keeps
the binding order exactly: eyebrow, headline, product explanation, access
proof, primary CTA, live proof, and secondary CTA. The support line follows.
Only then does the tall Hadrian Kapısı crop appear, followed by one compact
evidence ledger containing every required place label and the QR/browser cue.
The ledger is not interleaved with the first seven items. At 375×812, the
shared first-frame budget places a minimum 180 px recognizable preview of the
authentic Hadrian Kapısı crop immediately after the support line. Its
physical-stop target, QR mark, and browser endpoint are fully visible in the
same first-frame preview; the complete ledger labels and annotation rules
continue below it. The first viewport is tuned through the bounded header,
stack, and spacing budget—not reduced type or missing content—so the access
proof, both actions, photograph, and QR-to-browser endpoints are visible.

**Typography behavior.** The headline is the sole semantic `h1`, remains on
the approved two lines, and uses a heavy display sans with a compact line box.
The body uses a highly readable sans. Metadata uses a tabular or monospaced
companion only at a size that remains AA-readable. Red may emphasize rules,
the live marker, and one line of the headline, but the hierarchy must come
from scale and spacing rather than alternating typefaces. The direction does
not assume an unlicensed display font.

**Image crop.** The desired crop isolates one complete arch and its column as
a vertical limestone form with enough negative space for annotation rules.
The current 1280×720 photograph cannot supply that crop at production quality
without enlarging distractions or cutting the landmark into an ambiguous
detail. A stronger authentic, licensed Hadrian Kapısı photograph—preferably a
calmer oblique or frontal vertical frame—is therefore required before this
direction can ship. The current image is suitable only for rough concept
validation.

**Product cue.** A real QR mark is anchored to a small physical-stop target on
the photograph. A single red rule leads to a minimal browser outline beside
the dimensional-form, route, and contextual-guide symbols. The full immutable
product explanation sits immediately to its left, so the cue clarifies the
mechanism without becoming a mock product screen.

**CTA placement.** The primary action sits directly after the access-proof
row; the live proof separates it from the secondary action exactly as required
on mobile and remains part of that reading sequence on desktop. The support
line sits beneath the action group. No CTA is placed over the image.

**Motion concept.** After the copy is present, ledger rules extend from their
labels to the architectural details, followed by one short red trace from the
physical-stop target through the QR mark to the browser outline. The image may
settle by a few pixels; it does not pan, pin, or delay the reading sequence.

**Reduced-motion state.** The complete crop, ledger rules, QR-to-browser trace,
copy, evidence, and actions render in their final positions on first paint.
Nothing depends on sequencing to become legible or actionable.

**Principal tradeoff.** This is the most collectible and system-friendly
direction, but its strongest idea depends on photography the current asset
cannot support. Without the right architectural crop, the evidence ledger
becomes mannered decoration and risks the generic editorial aesthetic the
direction is meant to avoid.

### Direction B — Mediterranean Signal

**Design premise.** The hero is organized around one visible transfer of
meaning: a visitor stands at a real cultural stop, scans its QR, and opens a
browser-based 3B story, route, and contextual guide. Place, interaction, and
outcome are visible in one lateral read. Red is the signal itself, making the
bold visual language proprietary to TouriQR's mechanism.

**Desktop composition.** A 12-column split gives columns 1–5 to the immutable
copy sequence and columns 7–12 to a contained, high-impact Hadrian Kapısı
photograph. The gap between them is active: a red signal begins at a physical
stop target within the photograph, passes through a small QR tile on the
split boundary, and terminates in a slim browser-edge panel tucked partly into
the copy side. The panel carries recognizable browser chrome and the three
non-verbal product symbols, not a fabricated application interface. A compact
place-evidence rail sits within the photo's opaque lower margin and contains
`Hadrian Kapısı`, `Kaleiçi · Canlı rota`, `M.S. 130`, `Pamphylia`,
`36.89° N`, and `30.70° E`. This lateral chain makes the first-five-second
read explicit: physical place → QR → browser → 3B story, route, contextual AI.

**Mobile stacking order.** The split collapses without changing the binding
sequence: eyebrow, headline, product explanation, access proof, primary CTA,
live proof, and secondary CTA, then the support line. A single composite
visual follows: Hadrian Kapısı at the top, the QR tile attached to a real
architectural point, and the signal bending into a browser outline below it.
The place-evidence rail closes the visual. The cue is repeated as a vertical
mechanism rather than reduced to an illegible desktop thumbnail. The first
viewport uses the shared 375×812 budget: a minimum 180 px recognizable
Hadrian Kapısı preview appears immediately after the support line, with the
physical-stop target, QR tile, and browser-outline endpoint fully visible in
that first-frame composite. The full evidence rail and its labels continue
below the preview. The access proof and both actions remain visible without
shrinking, hiding, or truncating approved copy.

**Typography behavior.** The sole `h1` keeps the approved two-line wording in
a broad, heavy sans with short measure and decisive line spacing. The product
explanation remains large enough to carry product understanding on its own.
A compact utility face distinguishes the evidence rail, while numeric
coordinates use tabular figures. The red live marker and signal create
emphasis; oversized city type and magazine-style display labels are excluded.

**Image crop.** The preferred frame shows all three arches clearly enough to
identify Hadrian Kapısı while reserving a quiet edge for the stop target. The
current photograph can support implementation because the split contains the
image rather than demanding a full-bleed enlargement. It must be cropped above
the foreground flowers, with the signal target kept away from the yellow
vehicle and high-detail pedestrian area, and receive restrained color
normalization rather than a filter that falsifies the place. A calmer,
higher-resolution licensed frame would materially improve the result and
should be sought, but it is not a prerequisite for validating or shipping the
composition if the tested crop remains recognizably Hadrian Kapısı.

**Product cue.** This direction gives the cue the clearest causal structure.
The QR mark is visibly attached to the photographed place, and the red signal
enters a browser outline rather than a phone-shaped native-app mockup. The
dimensional-form, route, and contextual-guide symbols sit at the browser end
and remain subordinate to the complete product sentence. The cue is compact
enough to be supporting evidence, not the hero's dominant mockup.

**CTA placement.** The primary action follows the access proof and aligns with
the beginning of the signal, visually linking action and mechanism. The live
proof and secondary action complete the approved sequence below it. The
support line remains attached to the action group, not to the QR tile. Neither
action floats over photography.

**Motion concept.** Once all copy and controls are already visible, the
physical-stop target resolves, the red signal travels through the QR tile, and
the browser-end symbols register in a short three-beat sequence. The total
enhancement is brief and plays once; there is no scroll lock, pinned stage, or
cursor-following effect.

**Reduced-motion state.** The full red signal, QR tile, browser outline,
symbols, copy, actions, and evidence rail appear statically on first paint.
The visual relationship remains equally clear without animation.

**Principal tradeoff.** The connecting signal must be geometrically precise.
If it reads as a decorative swoosh, a route map, or a scan laser, the product
story weakens. Responsive artwork and crop-specific anchor positions require
careful implementation, but the composition does not require a new runtime or
unsupported media.

### Direction C — Living Archive

**Design premise.** The visitor encounters Hadrian Kapısı as a present,
inhabited place, then sees its historical and product context revealed as an
editorial interface. The photograph supplies immediacy; opaque white and red
archive layers organize the platform story without placing essential text
directly over a variable image.

**Desktop composition.** The authentic photograph fills the hero stage. An
opaque limestone-white copy plate occupies the left 42–46 percent of the
frame, with the full approved reading sequence inside it. On the right, a
vertical red archive index aligns to the gate's masonry and carries
`Hadrian Kapısı`, `Kaleiçi · Canlı rota`, `M.S. 130`, `Pamphylia`,
`36.89° N`, and `30.70° E`. A small QR target sits on a calm architectural
surface; a short connector opens into an opaque browser drawer at the lower
right containing recognizable browser chrome and the three product symbols.
No required text sits on an unprotected photographic area.

**Mobile stacking order.** The copy plate becomes the top of a normal document
flow and preserves the exact binding sequence: eyebrow, headline, product
explanation, access proof, primary CTA, live proof, and secondary CTA. The
support line follows. The full-width photograph then appears as a separate
block, followed by the archive index and the QR-to-browser drawer. The
immersive desktop overlap is intentionally removed rather than forcing text
onto a narrow image. Under the shared 375×812 budget, the photograph begins
immediately after the support line and exposes a minimum 180 px recognizable
Hadrian Kapısı preview before scrolling; its photographed physical-stop
target, QR mark, and browser-drawer endpoint are all visible in that preview.
The archive index, full browser drawer content, and complete metadata continue
below it. The first viewport continues to expose the access proof and both
actions without reducing approved body copy below 16 px or CTA hit areas below
44 px.

**Typography behavior.** The single `h1` remains the dominant element within
the opaque plate and keeps its two approved lines. The plate uses a strong
display sans plus a restrained utility face for archive metadata; it avoids
the high-contrast serif, pull-quote, and cover-line vocabulary of generic
editorial layouts. Red is reserved for the live index, QR connection, and
drawer edge. All copy retains AA contrast independent of the photograph.

**Image crop.** This direction requires a wide, high-resolution frame with
clear landmark identity, controlled highlights, and calm zones around the
right-side archive index and QR target. The current image's flowers, vehicle,
people, saturated sky, and deep local contrast remain conspicuous when
enlarged to an immersive stage. A stronger authentic, licensed Hadrian Kapısı
photograph is therefore required before this direction can ship; the present
asset may be used only to test plate proportions and fallback behavior.

**Product cue.** The QR target belongs to the photographed masonry, and its
short red connector terminates in a fully opaque browser drawer. The drawer
shows browser identity and the dimensional-form, route, and contextual-guide
symbols only. It is not a screenshot, simulated app, or interactive control.
The immutable product explanation remains visible in the copy plate.

**CTA placement.** Both actions remain inside the opaque copy plate. The
primary action follows the access proof, then the live proof and secondary
action follow in the approved sequence. The support line closes the group.
No action is positioned in the photograph or browser drawer.

**Motion concept.** The image is present immediately. After the copy plate is
stable, the archive index and browser drawer reveal with short, masked
translations that follow the masonry lines; the QR connector resolves last.
There is no background zoom, parallax requirement, scroll interception, or
motion-dependent disclosure.

**Reduced-motion state.** The photograph, opaque plate, archive index,
browser drawer, connector, copy, actions, and all required evidence render in
their final states immediately.

**Principal tradeoff.** This direction delivers the strongest sense of place
but is the most dependent on image quality and art direction. On mobile its
signature immersion necessarily becomes a conventional stacked layout, and
an insufficient photograph would make the entire hero feel like a tourism
campaign rather than a differentiated cultural platform.

## Comparative Scorecard

Scores use a 1–5 scale, where 5 is strongest. For `Implementation risk`, a
higher score means lower delivery risk and fewer unsupported dependencies.
First-five-second comprehension is treated as a gate rather than merely one
factor in an average: the physical place → QR → browser-based 3B story, route,
and contextual AI chain must be understandable before atmosphere can be
considered successful.

| Criterion | Editorial Artifact | Mediterranean Signal | Living Archive |
| --- | ---: | ---: | ---: |
| First-five-second comprehension | 4 | 5 | 4 |
| Emotional place quality | 4 | 4 | 5 |
| Product differentiation | 4 | 5 | 4 |
| Mobile resilience | 4 | 5 | 3 |
| Implementation risk | 2 | 4 | 2 |
| Future-destination extensibility | 5 | 5 | 4 |
| **Total** | **23/30** | **28/30** | **22/30** |

### Score Rationale and Implementation Risk

**Editorial Artifact — 23/30.** The copy-first field and linear ledger make
the mechanism clear, although the eye may initially read the composition as
museum publishing before it reads it as a browser product. Monumental
architecture gives strong place emotion, and the ledger is a differentiated,
repeatable device for future destinations. It stacks predictably on mobile.
Its risk score is low because the central crop cannot be produced convincingly
from the current photograph; shipping quality depends on acquiring a stronger
licensed source and keeping the annotations from becoming generic editorial
ornament.

**Mediterranean Signal — 28/30.** It is the only direction whose composition
itself explains the full physical-place-to-digital-outcome chain, so it leads
both comprehension and product differentiation. The contained photograph is
slightly less immersive than `Living Archive`, but it keeps Hadrian Kapısı
legible and gives product evidence equal authority. The lateral signal becomes
a clear vertical mechanism on mobile and can be re-anchored to any future
licensed destination photograph. Its principal implementation risk is
responsive anchor geometry; that is bounded HTML/CSS/SVG work and does not
require a new photo, a fake interface, WebGL, or scroll choreography.

**Living Archive — 22/30.** The full-stage photograph creates the strongest
emotional place quality, and the opaque plate protects copy clarity. The
browser drawer still communicates the product, but immersion competes with
the causal QR journey and loses much of its identity when stacked on mobile.
It can extend to future destinations if each supplies sufficiently art-directed
photography. Its low risk score reflects the required photo acquisition,
crop-sensitive overlay system, and higher likelihood that a mediocre source
turns the hero into an undifferentiated tourism image.

## Recommendation

Proceed to user review with `Mediterranean Signal` as the recommended
direction.

It best matches the approved landing narrative because it gives each layer a
distinct job without changing their order: the copy names TouriQR as the
expandable platform; the authentic Hadrian Kapısı image proves a physical live
stop; the attached QR and signal show access; the browser endpoint makes the
no-app delivery model visible; and the dimensional-form, route, and
contextual-guide symbols resolve the promised 3B story, selectable route, and
place-aware AI. `Kaleiçi · Canlı rota` remains evidence of the first working
experience rather than a destination-scale brand.

The direction also makes the desired bold red-and-white energy meaningful to
TouriQR. Red is not a magazine accent, giant place word, or atmospheric
overlay; it is the connective tissue between culture in the street and
context in the browser. The composition can ship with the existing licensed
photo after a disciplined crop and color normalization, while leaving a clear
upgrade path to calmer authentic photography.

This recommendation is not approval. Task 3 must present all three directions
to the user and stop for a direction decision before any production hero code
or normative implementation specification is created.

## Exploration Exclusions

The three directions intentionally exclude:

- generated or reconstructed Hadrian Kapısı imagery;
- unsupported or unlicensed place assets;
- fictional native-app or browser-product screens;
- essential copy or controls placed directly on variable photography;
- an oversized destination word, destination rail, or live-looking planned
  destinations;
- QR marks used as pattern, ornament, or the dominant focal point;
- hidden, animated-only, hover-only, or icon-only product explanation;
- Three.js, WebGL, scroll-jacking, pinned cinematic intros, and motion required
  for comprehension;
- any rearrangement of the binding mobile sequence or removal of first-viewport
  access proof and actions.
