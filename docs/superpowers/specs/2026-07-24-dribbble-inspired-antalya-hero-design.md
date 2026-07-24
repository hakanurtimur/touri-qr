# TouriQR Dribbble-Inspired Antalya Hero Design

Date: 2026-07-24  
Status: Approved for implementation

## Objective

Redesign the landing hero around the visual language of the “Japanese Tourism
Website – City Showcase Concept” while keeping TouriQR’s product proposition
immediately understandable.

The hero must communicate three facts within the first viewport:

1. TouriQR is an Antalya-wide destination experience platform.
2. Kaleiçi is the first working pilot, not the platform’s entire scope.
3. Visitors open location-specific stories and routes by scanning a QR code,
   without installing an app or creating an account.

## Visual Direction

Use a cinematic, photography-first composition rather than the current split
editorial layout.

- A real photograph of Hadrian’s Gate fills the hero viewport.
- A dark atmospheric scrim protects text contrast without obscuring the image.
- The navigation sits inside a wide translucent glass bar near the top.
- `ANTALYA` is the dominant centered title in a clean, wide sans-serif.
- Deep Antalya red is the single accent color.
- Surfaces use smoky black and milky translucent white rather than opaque cards.
- The existing serif display face remains available below the hero but is not
  used for the main `ANTALYA` title.
- The hero contains no WebGL or Three.js canvas.

### Core Tokens

- Background: `#060505`
- Foreground: `#FFF9F4`
- Glass surface: `rgb(255 255 255 / 12%)`
- Glass border: `rgb(255 255 255 / 24%)`
- Scrim: `rgb(6 5 5 / 52%)`
- Accent: `#8F3D43`
- Muted foreground: `rgb(255 249 244 / 72%)`
- Hero title font: Manrope, 600
- Interface font: Manrope, 500–700

## Hero Content Hierarchy

The content is deliberately shorter than the existing hero so the destination
photography remains dominant.

1. Eyebrow: `Akdeniz · Türkiye`
2. Main title: `ANTALYA`
3. Product line: `Şehri okut. Hikâyenin içine gir.`
4. Supporting promise:
   `QR noktalarından açılan 3B hikâyeler, seçilmiş rotalar ve yapay zekâ
   destekli keşif. Uygulama yok, hesap yok.`
5. Primary CTA: `Kaleiçi deneyimini aç`
6. Secondary CTA: `Nasıl çalışır?`
7. Pilot label: `Kaleiçi · Canlı pilot`

The primary CTA links to `/experience/hadrian`. The secondary CTA links to the
existing product-flow section.

## Composition

### Top Glass Navigation

- Left: TouriQR wordmark.
- Center: `Deneyim`, `Rotalar`, `Nasıl çalışır?`
- Right: language label and the primary route CTA.
- Minimum interactive target size is 44×44 pixels.
- Keyboard focus remains clearly visible.

### Center Stage

- The full-bleed Hadrian’s Gate image is the only LCP image and loads eagerly.
- `ANTALYA` is centered over the architecture at approximately `clamp(5rem,
  11vw, 10rem)`.
- The product line sits immediately below the title.
- The pilot label and primary CTA use the accent color to signal the active
  experience.
- The supporting promise stays below 70 characters per line.

### Bottom Story Rail

A translucent rail anchors the bottom of the hero.

- Four photographic chapters: Kaleiçi, Perge, Termessos, Side.
- Kaleiçi is interactive and marked `Canlı pilot`.
- Perge and Termessos are disabled and marked `Yakında`.
- Side is disabled and marked `Gelecek rota`.
- Status is conveyed by text as well as color.
- The rail includes a concise product explanation:
  `QR’ı okut, hikâyeyi aç, rotanı seç.`
- Disabled chapters remain visually discoverable but do not imply working
  functionality.

## Motion

Keep motion cinematic but restrained.

- On load, the navigation fades in over 300ms.
- `ANTALYA`, the product line, and CTA enter with a 40ms stagger using opacity
  and `translateY(18px)`.
- During the first scroll range, the photograph scales from `1` to `1.045`.
- The center content fades and moves upward while the bottom rail remains
  anchored long enough to establish the available chapters.
- The hero then releases into the existing product sections.
- Motion uses transforms and opacity only.
- `prefers-reduced-motion: reduce` removes parallax, scaling, and stagger while
  keeping all content visible.

## Product Narrative Below the Hero

The hero introduces the complete product promise. The sections below it remain
unchanged in this hero iteration. Their later section-by-section redesign
should provide proof in the following order:

1. Scan a QR code and open the experience without an account.
2. Explore a location-specific 3D story.
3. Select a route based on time and interest.
4. Ask questions through the AI guide.
5. Surface anonymous interaction signals in the operator panel.

The landing must continue presenting Kaleiçi as a proof of the broader Antalya
platform.

## Responsive Behavior

### Desktop

- Full-viewport photographic hero.
- Inset glass navigation and bottom rail.
- Four destination chapters remain visible simultaneously.

### Mobile

- Preserve the same full-screen photograph and centered `ANTALYA` identity.
- Collapse the navigation to wordmark plus a labeled menu control.
- Keep the product line and CTA above the fold.
- Convert the bottom rail into a compact glass panel with four small chapter
  thumbnails.
- No nested horizontal scrolling is required.
- Body copy remains at least 16 pixels and controls remain at least 44 pixels.

### Short Landscape

- Reduce vertical navigation padding and type size.
- Keep CTA, active pilot label, and all four destination chapters visible.
- Do not pin the hero in viewports at or below 520 pixels in height.

## Accessibility and Performance

- Use `next/image` with `fill`, accurate `sizes`, and an eager main hero image.
- The hero photograph has meaningful alternative text.
- Chapter thumbnails are decorative because adjacent text names each chapter.
- Maintain at least 4.5:1 contrast for normal text.
- Retain the skip link, semantic heading order, and internal `next/link`
  navigation.
- Prevent horizontal overflow at 375, 768, 1024, and 1440 pixel widths.
- Do not load Three.js, React Three Fiber, or a GLB on the landing hero.

## Verification

- Server-rendered hero contains one meaningful main photograph and four chapter
  photographs.
- No `<canvas>` or hero WebGL marker is rendered.
- Kaleiçi is the only enabled destination chapter.
- Primary CTA opens `/experience/hadrian`.
- Full test suite, lint, and production build pass.
- Visual review covers 1280×720, 375×812, and 667×375.
- Reduced-motion review confirms that no content depends on animation.

## Out of Scope

- Rebuilding the sections below the hero in this iteration.
- Making planned destinations interactive.
- Adding city-switching state or a full-screen carousel.
- Reintroducing the GLB into the landing hero.
