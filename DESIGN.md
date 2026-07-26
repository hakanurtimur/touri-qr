# TouriQR Design System

## Direction

The landing combines four approved Creative Production directions into one coherent system:

- Midnight Monument supplies the cinematic near-black 3D hero.
- Cartographic Journey supplies the route-line narrative and spatial progression.
- Museum Editorial supplies typographic precision and cultural authority.
- Mediterranean Signal supplies a restrained coral action cue.

The result is named **Cinematic Heritage Journey**. It is not a collage of styles: the shared system is a graphite atmosphere, warm limestone imagery, disciplined typography, and one continuous route signal.

## Color

| Token | Hex | Purpose |
| --- | --- | --- |
| `--night` | `#081018` | Primary page and WebGL atmosphere |
| `--night-raised` | `#101B26` | Raised dark sections |
| `--ink` | `#F6F0E5` | Primary text |
| `--muted` | `#B9C1C6` | Secondary text; must remain AA |
| `--cyan` | `#67E8F9` | Digital/QR signal and focus ring |
| `--gold` | `#D9A94E` | Route history and landmark nodes |
| `--coral` | `#E75B42` | Primary CTA only |
| `--line` | `#35424D` | Dividers and cartographic structure |

The color strategy is restrained: graphite and limestone dominate; cyan, gold, and coral are functional signals rather than decorative neon.

## Typography

- Display: `Bodoni Moda`, with Georgia as fallback. Use for the hero and decisive chapter statements only.
- Interface/body: `Manrope`, with system sans-serif fallback.
- Maximum display size: `clamp(3.25rem, 8.2vw, 6rem)`.
- Display tracking must not be tighter than `-0.035em`.
- Body text is at least `1rem`, line-height `1.6`, and capped at `68ch`.
- Labels use sentence case. Tracked uppercase is reserved for the TouriQR wordmark and real geographic metadata, not repeated section eyebrows.

## Layout

- Base gutter: `clamp(1.25rem, 4vw, 5rem)`.
- Content width: `min(100% - 2 * gutter, 1440px)`.
- Spacing scale: `8, 12, 16, 24, 32, 48, 72, 112, 160`.
- Corners: `0`, `8px`, `14px`, or pill for actions. No oversized rounded cards.
- One dominant idea per viewport. Sections alternate between immersive, editorial, and cartographic compositions.
- Cards are used only for route selection where comparison is a real affordance.

## Motion

- Animation stack: GSAP, `@gsap/react`, ScrollTrigger, React Three Fiber.
- Native document scroll remains authoritative; no Lenis and no scroll hijacking.
- Only the hero is pinned. Desktop range: approximately `220svh`; mobile uses a shorter sticky stage without hard pinning.
- Scroll-linked motion uses `scrub: 0.8–1`.
- Camera and model state are driven from one normalized progress value.
- DOM entrances use `expo.out`, `0.45–0.7s`, with no more than one or two animated elements per viewport.
- Animate transforms, opacity, clip paths, and material intensity; never layout dimensions or body copy parallax.
- Reduced motion disables pin/scrub choreography and shows the final hero composition immediately.

## Three-Dimensional Scene

- Use one dynamically imported R3F Canvas for the hero.
- Critical asset: `/models/hadrian-gate.glb`.
- Canvas DPR is capped at `[1, 1.5]`.
- Use two low-cost lights plus a one-frame contact shadow; no post-processing.
- Clone the loaded scene before material changes.
- The canvas is decorative on the landing and has `pointer-events: none`; all content and actions remain semantic HTML.
- WebGL failure leaves a composed CSS silhouette/gradient fallback and does not hide copy or navigation.

## Components

- Header: transparent at the top, compact dark surface after leaving hero, minimum 44px targets.
- Primary CTA: coral fill, dark ink, pill shape, arrow SVG, visible cyan focus ring.
- Secondary CTA: text link with a 1px underline rule and no ghost-card shadow.
- Route comparison: three editorial rows that branch from one master path.
- Pilot atlas: a vertical route line with four active stops and two expansion stops clearly labeled as extending the platform.
- Operator section: capability statements only; no invented counts, ratings, or completion percentages.

## Dashboard Surface

The Hotel Intelligence dashboard is intentionally denser than the cinematic
landing. It uses the official dark-surface TouriQR logo in its sidebar and the
light-surface logo in its compact mobile top bar. Dashboard coral and focus
states consume the shared `--tq-coral` and `--tq-focus` tokens; the visual
language remains a product workspace rather than a second landing page.

Its information architecture stays Antalya-first, with Kaleiçi explicitly
labeled as the sole prepared and measurable pilot. A guest-demo link can open
the account-free flow, but local-device feedback never changes the dashboard's
static fixtures or introduces live AI, revenue, booking, partner, GPS, or
personal-profile claims.

## Responsive and Accessibility

- Validate at 375, 768, 1024, and 1440 CSS pixels.
- Mobile prioritizes headline, CTA, and the pilot claim; the 3D object moves behind and below the copy.
- No horizontal page scroll. Horizontal route movement is not used on touch devices.
- Touch targets are at least 44 by 44 CSS pixels.
- Focus order follows DOM order and every icon-only action has a label.
- The page remains complete with JavaScript disabled except for the optional 3D and cinematic choreography.
