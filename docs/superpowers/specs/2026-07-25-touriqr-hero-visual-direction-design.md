# TouriQR Hero Visual Direction Design

Date: 2026-07-25  
Status: Approved visual direction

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
- A pinned intro or sticky behavior is prohibited only when it locks, delays,
  obscures, or reorders product comprehension. The selected hero remains in
  normal document flow by default.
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

## Direction Decision Record

On 2026-07-25 the user selected **Mediterranean Signal**. It is the only
normative direction. Its red path makes the real-stop → QR → browser
relationship legible, preserves the requested bold red/white cultural energy,
survives the binding mobile order, and can ship with the licensed photograph
already in the repository.

- `Editorial Artifact` is rejected: its replacement-photo dependency and
  museum-ledger treatment risk beige heritage nostalgia and generic magazine
  styling.
- `Living Archive` is rejected: its full-stage image and layered drawer depend
  too heavily on a stronger photograph and risk tourism-campaign styling or
  glass-card UI.

These names and reasons are decision history only. Do not implement or combine
either rejected direction with Mediterranean Signal.

## Normative Direction — Mediterranean Signal

### Principle and Exclusions

Show one causal transfer: a real stop at Hadrian Kapısı connects to a QR mark,
then to a recognizable web-browser endpoint. Red is this product signal—not
ornament, a route decoration, or a scan laser. The browser contains only
generic chrome plus symbols for 3B story, route, and contextual guide. It is
not a product screenshot, native-app screen, phone mockup, or unbuilt UI.

The approved product sentence remains the primary explanation. Do not add a
giant destination word, editorial cover lines, glass or blurred cards, beige
paper texture, fake screens, Three.js, WebGL, or scroll-jacking. The selected
hero remains in normal document flow by default.

### Exact Tokens

```css
:root {
  --hero-bg: #fffdfb;
  --hero-fg: #171311;
  --hero-accent: #c81d25;
  --hero-accent-hover: #a9161d;
  --hero-muted: #625b56;
  --hero-line: #d9d0ca;
  --hero-surface: #ffffff;
  --hero-surface-strong: #f4efeb;
  --hero-focus: #005fcc;
  --hero-shadow-photo: 0 18px 48px rgb(48 20 12 / 16%);
  --hero-space-1: 4px;
  --hero-space-2: 8px;
  --hero-space-3: 12px;
  --hero-space-4: 16px;
  --hero-space-5: 20px;
  --hero-space-6: 24px;
  --hero-space-8: 32px;
  --hero-space-10: 40px;
  --hero-space-12: 48px;
  --hero-space-16: 64px;
  --hero-radius-control: 0px;
  --hero-radius-photo: 0px;
  --hero-radius-qr: 0px;
  --hero-radius-browser: 2px;
  --hero-z-base: 0;
  --hero-z-photo: 10;
  --hero-z-normalize: 20;
  --hero-z-evidence: 30;
  --hero-z-signal: 40;
  --hero-z-browser: 50;
  --hero-z-header: 60;
  --hero-z-focus: 70;
}
```

Square geometry is intentional. Red is limited to the primary CTA, live dot,
signal, QR frame, and small evidence accents. Do not set paragraphs in red.
Controls are flat: no bordered interactive control may receive a decorative
shadow, including the photo shadow.

### Typography

Use `Manrope` through `next/font/google`, subsets `latin` and `latin-ext`,
`display: "swap"`, with the existing system-sans fallbacks. `latin-ext` is
mandatory for Turkish. Do not use Bodoni or add a magazine-style display face.

| Role | 375 px | 768 px | 1024 px | 1440 px | Weight | Tracking |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Eyebrow | 11/20 px | 12/20 px | 12/20 px | 12/20 px | 800 | 0.06em |
| Sole `h1` | 36/38 px | 52/54 px | 42/46 px | 56/58 px | 800 | -0.04em |
| Product explanation | 16/22 px | 18/28 px | 17/26 px | 18/28 px | 500 | -0.01em |
| Access proof | 11/16 px | 12/18 px | 12/18 px | 12/18 px | 800 | 0 |
| CTA | 15/20 px | 15/20 px | 15/20 px | 15/20 px | 800 | -0.01em |
| Live proof/support | 12/20 px | 13/20 px | 13/20 px | 13/20 px | 700/600 | 0 |
| Evidence metadata | 11/16 px | 11/16 px | 11/16 px | 11/16 px | 700 | 0.04em |

Put one explicit `<br>` between `Şehri okut.` and
`Hikâyenin içine gir.`; the headline must not wrap to a third line. This is
the only semantic `h1`. Never uppercase immutable Turkish copy with CSS.
Coordinates use tabular figures.

### Desktop Grid, Sizing, and Layers

At 1440 px the shell is exactly `1320px` wide with `60px` margins, 12 equal
`minmax(0, 1fr)` columns, and `24px` gaps. Copy occupies columns 1–5 with
`max-width: 536px`; visual evidence occupies columns 7–12. Column 6 stays free
for the signal transition. Product explanation has `max-width: 500px`; no copy
overlays the photograph.

At 1024–1439 px the shell is `calc(100% - 64px)`, capped at `1320px`, with 12
columns and `20px` gaps. Copy remains columns 1–5 and visual remains columns
7–12. At 1024 px the copy group is `388px`; use the specified 42 px `h1`.

Desktop header height is `72px`. The hero uses normal document flow,
`min-height: max(760px, calc(100svh - 72px))`, `padding-block: 48px`, and
visible block overflow. It grows rather than clipping under zoom or short
viewports. Copy is vertically centered. The visual reserves `480px` height at
1024 px and `520px` at 1440 px.

Back-to-front layer order is: background z0 → photo z10 → normalization z20 →
opaque evidence rail z30 → red path/target z40 → QR/browser z50 → header z60
→ focus z70.

### Copy, Actions, and DOM Order

DOM and keyboard order is eyebrow → `h1` → product explanation → access proof
→ primary CTA → live proof → secondary CTA → support line → visual evidence.
The access proof is one `44px` row of three text spans separated by `1px`
rules, not pills.

Primary and secondary CTAs are separate sibling links. Do not place them in a
grouped CTA row because live proof must remain between them. Both links are
`44px` high with `20px` horizontal padding. Primary is red with white text;
secondary is transparent with near-black text and a `1px` near-black border.
They size to their labels on desktop and use full content width on mobile.

### Reviewed 375×812 Budget

At exactly `375×812` CSS px the header occupies y=`0–48`. Hero gutters are
`20px`, leaving `335px` width. Copy occupies y=`48–456`, exactly `408px`:

| Item | Height | Gap after |
| --- | ---: | ---: |
| Top inset | 8 px | — |
| Eyebrow | 20 px | 4 px |
| Two-line `h1` | 76 px | 8 px |
| Four-line product explanation | 88 px | 8 px |
| Access proof | 44 px | 8 px |
| Primary CTA | 44 px | 4 px |
| Live proof | 20 px | 4 px |
| Secondary CTA | 44 px | 8 px |
| Support line | 20 px | 0 px |

The binding mobile order is:

1. eyebrow;
2. headline;
3. product explanation;
4. access proof;
5. primary CTA;
6. live Kaleiçi proof;
7. secondary CTA;
8. support line;
9. live-pilot visual evidence and QR-to-browser cue.

The required action order is specifically **primary CTA → live proof →
secondary CTA**, not grouped CTAs.

The visual gap is y=`456–464` (`8px`). Authentic photo is y=`464–652`
(`188px`). Signal band is y=`652–724` (`72px`). Therefore complete untruncated
copy and actions, `188px` of recognizable Hadrian Kapısı, and both endpoints
of the physical-stop → QR → browser relationship appear before scrolling,
with `88px` safety remaining. The full evidence rail continues below y=`724`.
Do not reduce type to preserve this budget at browser zoom above 100%.

### Authentic Photograph, Crop, Credit, and Fallback

Ship source `/images/landing/hadrian-gate.jpg` (`1280×720px`) with:

- title: `Hadrian's Gate, Antalya`;
- photographer: `Joe Wallace`;
- license: `CC BY-SA 2.0`;
- source:
  `https://commons.wikimedia.org/wiki/File:Hadrian%27s_Gate.jpg`;
- license URL: `https://creativecommons.org/licenses/by-sa/2.0/`;
- local record: `/photo-credits.txt`.

Expose `Fotoğraf: Joe Wallace · CC BY-SA 2.0` in the figure caption or its
immediate credit link. Preserve metadata in optimized derivatives.

At 1024 px and above, use source rectangle
`x=0, y=0, width=1280, height=640`; at 1440 display it as `648×324px`.
The source target `x=1030, y=210` maps to approximately `x=522, y=106`
using `x_display = x_source × 648 / 1280` and
`y_display = y_source × 324 / 640`.

At exactly 768 px, use source rectangle
`x=64, y=0, width=1152, height=648`, displayed without distortion as
`704×396px`. The same source target maps to approximately `x=590, y=128`
using `x_display = (x_source - 64) × 704 / 1152` and
`y_display = y_source × 396 / 648`.

At 769–1023 use source rectangle `x=40, y=0, width=1200, height=640`.
Map the target through that aspect-preserving source-to-display transform for
the rendered photo; do not reuse the exact 768 coordinate field outside its
breakpoint.

At 375–767 use source rectangle `x=100, y=0, width=1070, height=600`,
displayed `335×188px` at 375. The source target maps to approximately
`x=291, y=66` using `x_display = (x_source - 100) × 335 / 1070` and
`y_display = y_source × 188 / 600`. Focal points are `50% 40%` desktop and
`50% 42%` mobile.

Use exactly `filter: saturate(0.82) contrast(0.94) brightness(0.98)`. Crop and
normalization are the only permitted edits. Do not remove people or the yellow
vehicle, use generative fill, replace sky, warp, relight, reconstruct, or
otherwise change the landmark. Anchor the target to quiet right masonry at
source coordinate `x=1030, y=210`, away from the vehicle and pedestrians.

Image alt is `Hadrian Kapısı’nın üç kemerli taş cephesi, Kaleiçi, Antalya.`
On failure, retain reserved dimensions and show an opaque white fallback
reading `Hadrian Kapısı · Görsel yüklenemedi`; keep metadata and the browser
cue, and never substitute generated imagery. The fallback is operable but
fails visual-proof acceptance until the authentic image loads.

### Exact Signal, QR, and Browser Geometry

Use semantic HTML plus one inline SVG path—never canvas. At 1440 px the visual
coordinate system is `648×520`:

- photo: `x=0, y=0, width=648, height=324`;
- target center: `x=522, y=106`, a `24px` white disc with `3px` red ring and
  `4px` red center;
- QR tile: `x=280, y=292, width=64, height=64`;
- browser: `x=64, y=282, width=176, height=84`;
- `3px` connector: target → `(522,260)` → QR right midpoint `(344,324)` →
  QR left midpoint `(280,324)` → browser right midpoint `(240,324)`;
- evidence rail: `x=0, y=412, width=648, height=72`.

At 1024–1439 scale the coordinate field to visual width, but keep target
`24px`, stroke `3px`, QR `56px`, and browser `152×76px`.

At exactly 768 px the visual field is `704×476`:

- photo: `x=0, y=0, width=704, height=396`, using the exact undistorted
  `1152×648` source crop specified above;
- target center: `x=590, y=128`, a `24px` white disc with `3px` red ring and
  `4px` red center;
- QR tile: `x=304, y=404, width=64, height=64`;
- browser: `x=64, y=400, width=200, height=72`;
- `3px` connector: target → `(590,372)` → QR right midpoint `(368,436)` →
  QR left midpoint `(304,436)` → browser right midpoint `(264,436)`;
- signal band: `x=0, y=396, width=704, height=80`; evidence rail starts at
  `y=476`.

At 375×812 the visual field is `335×260`:

- photo: `x=0, y=0, width=335, height=188`;
- target center: `x=291, y=66`, same `24px` target;
- QR: `x=136, y=196, width=56, height=56`;
- browser: `x=0, y=196, width=120, height=56`;
- `3px` connector: target → `(291,180)` → QR right midpoint `(192,224)` →
  QR left midpoint `(136,224)` → browser right midpoint `(120,224)`;
- signal band: `x=0, y=188, width=335, height=72`;
- evidence rail starts at `y=260`, below the binding first-frame proof.

QR artwork validly encodes same-origin `/experience/hadrian`, error correction
M, with a four-module white quiet zone. Do not add a logo or alter modules. It
is supporting evidence; the primary CTA remains activation.

The browser is opaque white with a `1px` near-black border. Its `18px` top
strip has three `4px` circles and a neutral address line labeled `web`; its
body contains only line symbols for dimensional form, route, and contextual
guide. It has no content cards, controls, map, navigation, or fake data.
Visible `Tarayıcıda açılır` text identifies it as browser-based. The cue is
non-interactive and `aria-hidden="true"`; adjacent visually hidden text reads
`Fiziksel duraktaki QR kod, TouriQR deneyimini telefon tarayıcısında açar.`

Evidence rail order is exactly `Hadrian Kapısı` · `Kaleiçi · Canlı rota` ·
`M.S. 130` · `Pamphylia` · `36.89° N` · `30.70° E`. It is opaque white with
`1px` top/bottom lines. Mobile wraps it to two rows below the signal band and
keeps metadata at `11px`.

### Breakpoint Contract

| Breakpoint | Exact behavior |
| --- | --- |
| `<375px` | One column; `16px` gutters; `48px` header; natural height; 44px targets. Preserve order; no first-frame claim. |
| `375px` | Apply the reviewed ledger: `20px` gutters, `408px` copy, `8px` visual gap, `188px` photo, `72px` signal band. |
| `768px` | One column; `32px` gutters; `64px` header; content max `704px`; copy max `640px`; `32px` visual gap; `396px` photo; `80px` signal band. |
| `1024px` | Switch to 12-column split; `32px` gutters; `20px` gaps; `72px` header; `760px` hero minimum; `480px` visual. |
| `1440px` | Shell `1320px`; `60px` margins; `24px` gaps; `72px` header; `520px` visual; exact `648×520` geometry. |

Between breakpoints widths may be fluid, but type tokens, order, targets, crop
for the interval, and cue endpoint sizes do not interpolate. Do not use
`clamp()` for normative type. No width has a horizontal carousel or overflow.

### Motion and Reduced Motion

Motion is progressive enhancement; server-rendered HTML is complete and
actionable first.

- Motion-safe copy may animate from `translateY(8px)`/opacity 0 over `420ms`,
  easing `cubic-bezier(0.22, 1, 0.36, 1)`, with starts at
  `0, 40, 80, 120, 160, 200, 240, 280ms` in DOM order.
- Photo resolves from opacity `0.88` over `480ms`, same easing; no zoom, pan,
  or parallax.
- Target registers for `180ms`; signal draws for `360ms` after `120ms`; three
  browser symbols fade for `180ms` at `60ms` intervals. Play once.
- Below-fold continuation enters once at `IntersectionObserver` threshold
  `0.18` over `360ms`. Preserve native scroll; never intercept or lock it. A
  pinned intro or sticky behavior is prohibited only when it locks, delays,
  obscures, or reorders product comprehension; this hero uses normal flow by
  default.
- With `prefers-reduced-motion: reduce`, remove every animation, transition,
  opacity delay, stroke-dash offset, and transform. Copy, photo, connector, QR,
  browser, symbols, actions, and evidence render in final static positions on
  first paint.

### Accessibility Acceptance

- Exactly one `h1`; evidence uses `p`, `span`, `figcaption`, or `dl`.
- WCAG 2.2 AA: normal text at least `4.5:1`, large text at least `3:1`;
  essential text never sits on photography.
- Every link is at least `44×44px`. Focus is a `3px --hero-focus` outline with
  `3px` offset and is never clipped.
- Keyboard and screen-reader order matches DOM: primary CTA → live proof →
  secondary CTA, not grouped CTAs.
- Decorative QR/browser SVG parts are hidden; the mechanism has adjacent
  accessible text; the photo has meaningful alt.
- At 200% zoom from 320 px upward: no horizontal overflow, overlap, hidden
  copy, or trapped focus.
- No critical copy, action, evidence, or explanation exists only in canvas,
  images, CSS generated content, hover, or animation.

### Performance Acceptance

- Produce AVIF/WebP derivatives while retaining source and credit. Initial hero
  image transfer is at most `180 KiB`; inline signal/QR/browser SVG at most
  `8 KiB`.
- Candidates are `480w`, `768w`, `1280w`; use
  `sizes="(min-width: 1440px) 648px, (min-width: 1384px) 650px, (min-width: 1024px) calc((100vw - 84px) / 2), (min-width: 768px) 704px, calc(100vw - 40px)"`.
- Preload only the selected candidate. Set `fetchpriority="high"`,
  `decoding="async"`, explicit dimensions/aspect ratio, and no hero lazy-load.
- Reserve photo, signal, evidence, button, and font line boxes in initial CSS.
  Hero CLS is at most `0.05`; Lighthouse mobile LCP at most `2.5s`.
- JavaScript failure leaves the complete static composition and working CTAs.
  The hero needs no WebGL, Three.js, canvas, or autoplay media.

## Approval Self-Review

- [x] Mediterranean Signal alone is normative and status is approved.
- [x] Exact copy and one-`h1` hierarchy are preserved.
- [x] Mobile order is primary CTA → live proof → secondary CTA.
- [x] The 375×812 ledger includes complete copy/actions, `188px` authentic
  photo, QR, and browser endpoint before scrolling.
- [x] Red/white mechanism excludes beige nostalgia, generic magazine styling,
  destination type, glass cards, and fake screens.
- [x] Licensed photo ships with only crop/normalization; no reconstruction.
- [x] Browser delivery is explicit; no native app is implied.
- [x] Tokens, breakpoints, focal points, geometry, motion, reduced motion,
  accessibility, credit/fallback, and performance are exact.
