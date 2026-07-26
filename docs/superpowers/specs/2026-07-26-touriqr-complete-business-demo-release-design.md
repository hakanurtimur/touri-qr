# TouriQR Complete Business Demo Release Design

## Purpose

Ship one coherent, deploy-ready TouriQR demo that sells the product to hotel
operators and lets a jury member complete the entire guest journey from the
same landing page:

1. Understand the Antalya-wide business promise.
2. Open the Hotel Intelligence dashboard.
3. Scan or tap the guest-demo QR.
4. Complete an account-free preference flow.
5. Watch a transparent static-AI planning state.
6. Follow either a lightweight or immersive 3D Kaleiçi route.
7. Receive contextual city and hotel recommendations.
8. Complete every required stop and submit experience feedback.

Kaleiçi remains the only ready and measurable pilot. Konyaaltı, Düden–Lara,
Perge, Termessos, and Side remain planned or candidate Antalya experiences.

## Release Principles

- Preserve the approved cinematic landing composition and photography.
- Reframe the landing for hotel/business buyers without turning it into a
  dashboard.
- Use the supplied official TouriQR assets without recoloring, distorting, or
  rearranging them.
- Keep the guest experience account-free.
- Use deterministic demo logic and label it honestly as a static AI
  simulation; do not connect a live LLM for this release.
- Generate the QR from the request origin so local, preview, and production
  deployments always open the correct onboarding URL.
- Store feedback locally for the demo. Keep its data contract small enough to
  replace with Supabase later without changing the UI.
- Every important action must remain usable without WebGL.

## Brand System

### Official assets

Copy the approved package into `apps/web/public/brand/`:

- `touriqr-logo-horizontal-primary-dark.svg` for ink/dark surfaces.
- `touriqr-logo-horizontal-primary-light.svg` for limestone/light surfaces.
- `touriqr-icon-primary.svg` for compact navigation and feedback identity.
- `touriqr-app-icon-light.svg` for application metadata.
- supplied 16, 32, 48, and ICO favicon exports.

Minimum horizontal logo width is 120px and minimum icon size is 24px. Preserve
one QR-module-equivalent clear space around every lockup.

### Shared tokens

The landing remains the source of truth:

- Ink: `#071A20`
- Limestone: `#F7F3EA`
- Coral / Touri red: official `#EB3852`
- Sea: `#0A6F74`
- Cyan focus: `#67E8F9`
- Gold route signal: `#D9A94E`

Manrope is the product/interface face. Bodoni Moda is reserved for decisive
editorial headings. Existing Archivo display usage may remain on the cinematic
landing when it is already baked into the approved composition. All product
surfaces share the same focus ring, 44px minimum targets, status pills, and
logo component.

## Landing Information Architecture

### 1. Business hero

- Eyebrow: `TouriQR Hotel Intelligence`
- Headline: `Misafir deneyimini Antalya’nın tamamına bağlayın.`
- Lead: `Tek QR ile hesap gerektirmeyen bir misafir akışı açın; Antalya
  genelindeki statik tercih eşleşmelerini ve hazır Kaleiçi pilotunun anonim
  sinyallerini tek yerde değerlendirin.`
- Primary CTA: `Demo Admin Dashboardu` → `/dashboard/demo-hotel`
- Secondary CTA: `Misafir deneyimini başlat` →
  `/hotel/demo-hotel/plan?source=landing`
- Persistent disclosure: `Demo veri · Kaleiçi hazır pilot`
- The displayed QR opens the same onboarding URL as the secondary CTA.

### 2. Antalya platform scope

Heading: `Antalya genelinde deneyim için tek katman.`

Kaleiçi is `Hazır pilot`. Konyaaltı and Düden–Lara are
`Konsept · Planlanıyor`. Perge, Termessos, and Side are `Aday deneyim`.
Only Kaleiçi receives a guest-demo action or performance language.

### 3. Value exchange

Heading: `Misafir için sürtünmesiz. İşletme için karar bağlamı.`

Present equal value:

- Visitor: account-free, app-free, preference-based discovery.
- Hotel: anonymous experiment signals and a concrete next action.

### 4. Ready-pilot proof

Keep the route and 3D atlas chapters, but frame them as evidence:

- `Üç niyet, tek hazır deneyim.`
- `Kaleiçi’nde altı 3B durak hazır.`

### 5. Hotel intelligence

Heading: `Kişisel profil değil, anonim karar bağlamı.`

CTA: `Karar merkezini incele` → `/dashboard/demo-hotel`

### 6. Close

- Heading: `Antalya için tasarlandı. Kaleiçi’nde hazır.`
- Primary CTA: `Demo Admin Dashboardu`
- Secondary CTA: `Kaleiçi misafir deneyimini aç`

The global landing header also exposes `Demo Admin Dashboardu`.

## Dynamic Demo QR

Create `/api/demo-qr` as a dynamic SVG route. It encodes:

```text
{request origin}/hotel/demo-hotel/plan?source=qr
```

The route returns a cache-safe SVG with a quiet zone and high contrast. The
landing uses it as an image and pairs it with a normal text link. Tests decode
or inspect the generator input rather than snapshotting SVG noise. The legacy
Hadrian-only QR is retired.

## Guest Onboarding

Keep the existing account-free multi-step structure and deterministic route
planner. Restyle it with the landing brand tokens, official light-surface logo,
and consistent typography.

Add a required presentation choice:

- `Hafif rota` → `mode=simple`
- `3B sürükleyici` → `mode=3d`
- helper copy explains that the lightweight mode is better for limited data or
  unsupported WebGL.

The generated route URL carries only the minimum public context:

```text
/experience/kaleici
  ?plan={KaleiciPlanId}
  &mode={simple|3d}
  &food={yes|no}
  &budget={economic|balanced|comfortable}
  &from=demo-hotel
  &return={hotel|none}
```

The generation screen visibly says `TouriQR AI rota simülasyonu` and shows
which preferences affected the result. It must never claim a live model.

## Complete Route Experience

### Modes

- `mode=3d`: current GLB scene, camera controls, story sheet, and loading/error
  states.
- `mode=simple`: a non-WebGL editorial stop visual with the same route machine,
  story, timeline, recommendation, and completion controls.
- WebGL failure in 3D mode offers one-click continuation in lightweight mode
  instead of ending the journey.

Both modes use the landing tokens and official dark-surface logo.

### Completion integrity

Maintain a visited-stop set. A route can be completed only after every stop in
the selected plan has been visited. Timeline navigation remains available, but
the completion action explains which stops remain.

### Contextual recommendations

Static recommendations are selected deterministically:

- food interest + budget chooses a city break variant;
- hotel return preference enables the hotel service recommendation;
- accepted suggestions appear in the completion summary as planned additions.

Copy must distinguish a suggestion from a confirmed booking or route mutation.
No partner, reservation, live inventory, or revenue claim is allowed.

### Feedback

After completion, render a compact feedback panel:

- required 1–5 rating using accessible buttons;
- optional short comment, maximum 280 characters;
- mode and plan recorded automatically;
- clear `Demo cihazında saklanır` disclosure;
- submit confirmation and restart/home actions.

Persist the latest feedback record in `localStorage` under a versioned key.
The screen remains usable when storage is unavailable and reports a successful
demo acknowledgement without inventing server persistence.

## Dashboard Integration

Keep the recently completed Antalya-first dashboard. Replace placeholder text
wordmarks with the official logo and align coral/focus tokens with the shared
brand system. Keep its denser product layout distinct from the cinematic
landing.

Add no new live metrics from the local feedback. The dashboard may link back to
the guest demo but must not imply that a submitted local feedback record has
entered its static fixture dataset.

## Metadata and Deployability

- Update root metadata, Open Graph text, robots, sitemap, and README for the
  hotel/business promise and complete demo routes.
- Add `.env.example` documenting optional `NEXT_PUBLIC_SITE_URL`.
- Add `apps/web/vercel.json` with the Next.js framework declaration.
- Vercel project settings: Root Directory `apps/web`, Node.js 22.
- Production QR does not depend on `NEXT_PUBLIC_SITE_URL`; metadata does.

## Testing and Acceptance

### Automated

- Brand asset/wordmark rendering tests.
- B2B landing copy, CTA, and truth-label tests.
- QR generator target-origin tests.
- Onboarding mode/URL contract tests.
- Route planner context tests.
- Simple/3D rendering and WebGL fallback tests.
- Contextual recommendation tests.
- Completion gating tests.
- Feedback validation/storage-failure tests.
- Existing dashboard and all prior suites remain green.
- `pnpm lint`, `pnpm build`, and GLB validation pass.

### Browser

Validate at 1440×900 and 375×812:

- landing has no overflow and exposes both business and guest actions;
- QR URL opens the account-free onboarding;
- onboarding can complete in both modes;
- simple mode requires no canvas;
- 3D mode loads a real Kaleiçi model;
- contextual city and hotel cards can be accepted/skipped;
- completion is gated until all stops are visited;
- feedback confirms submission;
- dashboard remains responsive and error-free.

## Release

The GitHub target is the empty repository
`git@github.com:hakanurtimur/touri-qr.git`. SSH access is verified. Exclude
tooling output, `.next`, `.claude`, `.idea`, Playwright artifacts, and temporary
SDD files. Stage the complete product source, required GLBs/images/brand assets,
documentation, and deploy configuration. After fresh verification, create one
intentional release commit on the current product branch and push it as remote
`main`.
