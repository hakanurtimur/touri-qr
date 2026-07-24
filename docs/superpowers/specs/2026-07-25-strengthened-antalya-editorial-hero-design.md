# TouriQR Strengthened Antalya Editorial Hero Design

Date: 2026-07-25  
Status: Approved for implementation

## Objective

Strengthen the existing Antalya hero without replacing its core composition.
The result should feel like a premium cultural editorial rather than a generic
travel landing page or a direct copy of the “Japanese Tourism Website – City
Showcase Concept.”

The visual balance is:

- 70% existing museum-editorial TouriQR identity
- 30% cinematic photography and interface discipline

The first viewport must communicate:

1. TouriQR is an Antalya-wide destination experience platform.
2. Kaleiçi is the first live pilot, not the product’s full scope.
3. Visitors open location-specific stories and routes by scanning a QR code,
   without installing an app or creating an account.
4. The product combines 3D storytelling, curated routes, and an AI guide.

## Preserve

The following parts of the current hero remain:

- Warm limestone-ivory background.
- Split editorial composition: product story on the left, cultural photograph
  on the right.
- Bodoni display typography for the main product statement.
- Oversized `ANTALYA` word behind the photo stage.
- Vermilion photo frame and accent color.
- Hadrian’s Gate as the live Kaleiçi pilot image.
- Four-destination chapter rail for Kaleiçi, Perge, Termessos, and Side.
- Existing navigation structure and internal anchors.
- Real photography with no WebGL or Three.js canvas.

## Strengthen

### Cultural Identity

Use Antalya-specific cues rather than imported Japanese visual motifs.

- Limestone and travertine ivory provide the base surface.
- Vermilion references Mediterranean heat, historic roof tiles, and the
  project’s existing editorial accent.
- Roman arch geometry appears through photo framing and thin structural lines.
- Museum-label metadata adds context without becoming decoration:
  `Hadrian Kapısı`, `M.S. 130`, `Pamphylia`, `36.89° N`, `30.70° E`.
- Subtle paper grain or CSS noise may be used at very low opacity.
- Avoid tourism clichés such as palm-tree icons, passport stamps, map pins, or
  generic beach graphics.

### Core Tokens

- Paper: `#FFF8EE`
- Editorial ink: `#171412`
- Editorial muted: `#685F57`
- Editorial line: `#D8CEC2`
- Vermilion: `#E5483A`
- Deep vermilion: `#B92B22`
- Night surface for the destination rail: `#081018`
- Light text: `#F6F0E5`
- Display font: Bodoni Moda, 500–600
- Interface font: Manrope, 500–800

## Hero Content Hierarchy

### Editorial Story

1. Eyebrow: `Akdeniz · Türkiye`
2. Main statement: `Antalya’yı okut. Hikâyenin içine gir.`
3. Supporting promise:
   `QR noktalarından açılan 3B hikâyeler, seçilmiş rotalar ve yapay zekâ
   destekli keşif. Uygulama yok, hesap yok.`
4. Primary CTA: `Kaleiçi deneyimini aç`
5. Secondary CTA: `Nasıl çalışır?`

The primary CTA links to `/experience/hadrian`. The secondary CTA links to the
existing product-flow section.

### Product Signal Strip

Add a compact, non-card-like signal row below the supporting promise:

- `QR ile aç`
- `3B hikâyeyi keşfet`
- `AI rehbere sor`

The signals use a number, thin rule, and short label. They must not look like
rounded SaaS feature pills. `Uygulama yok · hesap yok` appears as a small
supporting proof line near the primary CTA.

### Antalya Identity

The oversized `ANTALYA` word stays over the right half of the hero and remains
partially occluded by the photo. It acts as a place identity rather than the
main heading, so the semantic `h1` remains the product statement on the left.

## Photo Stage

- Retain the right-side framed image rather than making it full-screen.
- Use the real Hadrian’s Gate photograph as the only eager LCP image.
- Apply a restrained warm grade: slightly reduced saturation, protected stone
  detail, and no heavy red overlay.
- Keep the vermilion offset frame, but refine it into a clean architectural
  plane rather than a generic drop shadow.
- Add a paper caption plate:
  - `Hadrian Kapısı`
  - `Kaleiçi · Canlı rota`
- Add small archival metadata at the image edges:
  - `M.S. 130`
  - `Pamphylia`
  - geographic coordinates
- Metadata must remain readable and must not cover the gate’s primary arches.

## Destination Chapter Rail

The four-destination rail remains at the bottom of the hero and becomes more
editorial and photographic.

- Kaleiçi: enabled, `Canlı pilot`.
- Perge: disabled, `Planlanıyor`.
- Termessos: disabled, `Planlanıyor`.
- Side: disabled, `Gelecek rota`.
- Each chapter keeps a real photograph with a dark readability scrim.
- The active Kaleiçi chapter uses a vermilion top rule and explicit status
  label.
- Planned chapters remain visible but subdued; status is expressed by text as
  well as color.
- The rail should feel like a set of archival contact sheets, not a generic
  application tab bar.
- Kaleiçi is the only interactive chapter.

## Motion

Use GSAP for restrained, editorial motion.

- On entry, the photo stage reveals over 500ms by animating
  `clip-path: inset(0 0 92% 0)` to `clip-path: inset(0)`.
- The main statement and product signals enter with opacity and
  `translateY(18px)` using a 40ms stagger.
- During the first desktop scroll range:
  - the Hadrian photograph scales from `1` to `1.025`;
  - `ANTALYA` moves upward by approximately `3vh`;
  - the vermilion frame moves downward by approximately `1.5vh`;
  - the left story fades only after the user has read the product promise.
- The chapter rail stays visually stable and does not become a carousel.
- Animate transforms and opacity only.
- `prefers-reduced-motion: reduce` removes clipping, parallax, and stagger while
  keeping all content visible.
- Do not pin the hero in viewports at or below 520 pixels in height.

## Responsive Behavior

### Desktop

- Preserve the current left-story/right-photo split.
- Keep the photo stage around 51% of the viewport width.
- Keep the full four-chapter rail visible.
- Maintain a readable supporting-text measure below 58 characters per line.

### Tablet and Mobile

- Stack in this order:
  1. `ANTALYA` identity
  2. Hadrian’s Gate photo stage
  3. product statement and promise
  4. product signal strip
  5. CTAs
  6. two-by-two destination rail
- Keep the photo framed rather than edge-to-edge.
- Preserve the Bodoni/Manrope pairing.
- Body copy remains at least 16 pixels.
- All interactive targets remain at least 44×44 pixels.
- No nested horizontal scrolling.

### Short Landscape

- Keep the existing compact split composition.
- Reduce the `ANTALYA` and statement sizes without hiding them.
- Keep the main CTA and all four destination chapters visible.
- Disable hero pinning and nonessential entrance choreography.

## Product Narrative Beyond the Hero

The strengthened hero introduces the product promise. Sections below it remain
unchanged in this iteration and will be refined one at a time later:

1. Scan a QR code and open the experience without an account.
2. Explore a location-specific 3D story.
3. Select a route based on time and interest.
4. Ask questions through the AI guide.
5. Surface anonymous interaction signals in the operator panel.

Kaleiçi remains the concrete proof of a broader, expandable Antalya platform.

## Accessibility and Performance

- Use `next/image` with `fill`, accurate `sizes`, and an eager main image.
- Give the main Hadrian’s Gate image meaningful alternative text.
- Treat destination thumbnails as decorative because adjacent labels name each
  chapter.
- Maintain at least 4.5:1 contrast for normal text.
- Retain the skip link, semantic heading order, visible focus states, and
  internal `next/link` navigation.
- Prevent horizontal overflow at 375, 768, 1024, and 1440 pixel widths.
- Do not load Three.js, React Three Fiber, or GLB assets in the landing hero.

## Verification

- The server-rendered hero contains one meaningful main photograph and four
  chapter photographs.
- No `<canvas>` or hero WebGL marker renders.
- Kaleiçi is the only enabled chapter.
- The hero contains all three product signals.
- The primary CTA opens `/experience/hadrian`.
- Full test suite, lint, and production build pass.
- Visual review covers 1280×720, 375×812, and 667×375.
- Reduced-motion review confirms that no information depends on animation.

## Out of Scope

- Replacing the split hero with a full-screen photographic design.
- Rebuilding the sections below the hero.
- Making planned destinations interactive.
- Adding city-switching state or a carousel.
- Reintroducing the GLB into the landing hero.
