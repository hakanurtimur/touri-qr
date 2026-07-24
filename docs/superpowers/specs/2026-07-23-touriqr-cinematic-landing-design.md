# TouriQR Cinematic Landing Design

Date: 2026-07-23  
Status: Approved for implementation

## Goal

Build a production-quality, scroll-driven landing page that positions TouriQR as an Antalya-wide destination-experience platform while presenting Kaleiçi as the first live pilot.

## Core Message

Headline: `Antalya'yı okut. Hikâyenin içine gir.`

Supporting promise: QR touchpoints open account-free 3D stories in the browser and connect individual places into curated journeys.

## Section Architecture

### 1. Fixed navigation

The navigation contains the TouriQR wordmark, `Deneyim`, `Rotalar`, and `Nasıl çalışır?`, plus one primary `Rotayı keşfet` action. It is transparent over the hero and gains a compact dark surface after the hero.

### 2. Cinematic hero

A dynamically imported R3F Canvas renders the Hadrian Gate model. On desktop, one ScrollTrigger timeline pins the stage and scrubs from a wide Antalya-platform composition toward the gate threshold. The HTML headline remains the primary content and the model is decorative.

Hero progression:

1. The model emerges from a dark limestone atmosphere.
2. The camera advances and the title resolves.
3. The copy transitions from Antalya-wide promise to `İlk canlı deneyim: Kaleiçi`.
4. The route signal leaves the gate and continues into the document.

### 3. Platform statement

An editorial light-on-dark statement explains that Kaleiçi is the proof, not the product boundary. A restrained Antalya outline motif opens the story from one district to an expandable city platform.

### 4. Route branching

Three curated Kaleiçi modes branch from a single route line:

- Quick Discovery, 30–35 minutes.
- History and Culture, 60 minutes.
- Photo and Sunset, 60 minutes.

The routes are comparison rows, not generic feature cards. Each shows its narrative intent and stop sequence without implying live navigation.

### 5. Pilot landmark atlas

The pilot atlas presents Hadrian Gate, Hesapçı Street, Kesik Minare, and Hıdırlık Tower as the working core. Yivli Minaret and Old Marina extend the content set and demonstrate how the platform expands. Labels must not imply that all six models are already live until their files are present.

### 6. Scan, explore, continue

An ordered three-step sequence explains the zero-account visitor flow. A stylized QR signal is decorative and must not masquerade as a scannable production code.

### 7. Operator capability

Explain what TouriQR can measure anonymously—scan events, route starts, stop engagement, and completion—without showing fictional values. This section introduces the future business panel while keeping the landing tourist-first.

### 8. Final invitation

The route line resolves into the closing CTA. The closing copy returns to Antalya-wide scale and labels Kaleiçi as the first available experience.

## Technical Architecture

- Keep `src/app/page.tsx` as a Server Component.
- Move the current Hadrian demo to `/experience/hadrian`.
- Render static landing content on the server.
- Dynamically import the R3F hero from a leaf Client Component with `ssr: false`.
- Scope GSAP with `useGSAP` and register ScrollTrigger once in the client module.
- Use a single normalized scroll-progress store shared with the R3F camera rig.
- Load only `hadrian-gate.glb` in the landing hero.
- Preserve a complete semantic HTML fallback when JavaScript or WebGL fails.

## Performance

- Canvas DPR `[1, 1.5]`.
- No post-processing.
- One-frame contact shadow at 256–512 resolution.
- Two non-shadow lights plus one restrained key light.
- No OrbitControls on the scripted landing.
- No more than one pinned section.
- Split GSAP/R3F into the client hero chunk.
- Preload only the hero GLB; other landmark files remain lazy.

## Accessibility

- WCAG 2.2 AA contrast.
- Skip link, semantic headings, visible focus styles, 44px targets.
- Native scrolling and page zoom remain enabled.
- `prefers-reduced-motion` disables pinning, camera scrub, route drawing, and entrance transforms.
- Decorative canvas and route SVG are hidden from assistive technology.
- Content is visible before animation initialization.

## Acceptance Criteria

1. The first viewport says Antalya, not only Kaleiçi.
2. Kaleiçi is explicitly described as the first live pilot.
3. The primary CTA opens the existing Hadrian experience route.
4. Three approved route modes and their exact durations are visible.
5. No fictional analytics, testimonials, ratings, or partners appear.
6. Desktop has one smooth pinned 3D hero; mobile and reduced motion remain fully usable.
7. Production build, unit tests, 375px and 1440px screenshots, keyboard checks, and reduced-motion checks pass.
