# TouriQR Mediterranean Signal Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace only the landing hero with the approved “Mediterranean Signal” composition so the first viewport explains TouriQR, proves the account-free QR-to-browser flow, and presents Kaleiçi as the first live example.

**Architecture:** Keep `LandingPage` and all sections below the hero intact, but extract the hero into a server-rendered `HeroSection` with a focused CSS module and a semantic `HeroSignalGraphic`. Generate a deterministic QR SVG at development time, keep every essential element visible without JavaScript, and isolate optional one-shot entrance motion in a tiny client component while retaining the existing below-fold route and network motion.

**Tech Stack:** Next.js 16.2.10 App Router, React 19.2.4, TypeScript 5, CSS Modules, `next/image`, Vitest 4.1.10, happy-dom, GSAP only for existing below-fold motion, Node `qrcode` for build-time QR generation.

## Global Constraints

- Work in `/Users/admin/Documents/touriQR-ai/.worktrees/3d-gen-prompts`; do not create another worktree.
- Preserve all pre-existing dirty landing, image, 3D prompt, and output changes; stage only the exact files listed by each task.
- The approved visual specification is `docs/superpowers/specs/2026-07-25-touriqr-hero-visual-direction-design.md`; its copy, ordering, tokens, geometry, credit, crop, motion, and accessibility rules are binding.
- Use exactly one semantic `h1`, with `Şehri okut.` and `Hikâyenin içine gir.` on separate lines.
- On mobile the DOM order is eyebrow → headline → product explanation → access proof → primary CTA → live proof → secondary CTA → support line → visual evidence.
- At `375×812`, preserve the approved `48 + 408 + 8 + 188 + 72 = 724px` first-frame ledger and keep both QR-flow endpoints visible.
- Use only `/images/landing/hadrian-gate.jpg`, credited `Fotoğraf: Joe Wallace · CC BY-SA 2.0`; do not generate, retouch, reconstruct, or replace it.
- The hero may not use Three.js, React Three Fiber, WebGL, canvas, a fake native app, glass cards, a destination rail, or the oversized `ANTALYA` word.
- QR artwork encodes the exact same-origin value `/experience/hadrian`, error correction `M`, and margin `4`; runtime code consumes the committed SVG and does not generate QR data.
- Use Manrope with `latin` and `latin-ext`; the page already exposes `--font-manrope` through `next/font/google`.
- Hero colors are `#fffdfb`, `#171311`, `#c81d25`, `#a9161d`, `#625b56`, `#d9d0ca`, `#ffffff`, `#f4efeb`, and focus `#005fcc`.
- Every link has a minimum `44×44px` hit target and a visible `3px #005fcc` focus outline with `3px` offset.
- Essential content is server-rendered and visible when JavaScript, image loading, or animation fails.
- Hero motion plays once, never pins or scrubs, and becomes fully static under `prefers-reduced-motion: reduce`.
- Read `apps/web/AGENTS.md` and the local Next.js 16 font/image guides before changing Next.js code. Use `fetchPriority="high"` with `loading="eager"` for the LCP image; do not use deprecated `priority` and do not combine `preload` with those props.
- Acceptance targets are LCP `≤2.5s`, CLS `≤0.05`, WCAG 2.2 AA contrast, no horizontal overflow from `320px` upward, and no lost content at 200% zoom.

---

### Task 1: Lock the exact hero content and semantic contract

**Files:**
- Modify: `apps/web/src/features/landing/landing-content.ts`
- Modify: `apps/web/src/features/landing/landing-content.test.ts`

**Interfaces:**
- Consumes: the immutable copy and mobile order in the approved visual specification.
- Produces: the passing `HeroCopy` and `LANDING_COPY.hero` data contract consumed by Task 3.

- [ ] **Step 1: Add a failing exact-copy test without changing the existing route and GLB assertions**

Append this test to `landing-content.test.ts`:

```ts
it("locks the approved Mediterranean Signal hero copy", () => {
  expect(LANDING_COPY.hero).toEqual({
    eyebrow: "TouriQR · QR tabanlı kültürel keşif platformu",
    headline: ["Şehri okut.", "Hikâyenin içine gir."],
    explanation:
      "TouriQR; kültürel durakları QR ile açılan 3B hikâyelere, ilgiye göre seçilebilen rotalara ve bulunduğun yeri bilen yapay zekâ rehberine dönüştürür.",
    accessProof: ["Uygulama yok", "Hesap yok", "QR ile anında açılır"],
    primaryCta: "Kaleiçi deneyimini aç",
    liveProof: "İlk canlı deneyim · Kaleiçi, Antalya",
    secondaryCta: "Platform nasıl çalışır?",
    support: "Telefon kamerası yeterli.",
  });
});
```

- [ ] **Step 2: Run the content test and confirm the contract is missing**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/landing-content.test.ts
```

Expected: FAIL because `LANDING_COPY.hero` is undefined.

- [ ] **Step 3: Add a nested hero contract without changing copy used by the header, closing CTA, routes, or operator section**

Add above `LandingCopy` in `landing-content.ts`:

```ts
export interface HeroCopy {
  readonly eyebrow: string;
  readonly headline: readonly [string, string];
  readonly explanation: string;
  readonly accessProof: readonly [string, string, string];
  readonly primaryCta: string;
  readonly liveProof: string;
  readonly secondaryCta: string;
  readonly support: string;
}
```

Add `readonly hero: HeroCopy;` to `LandingCopy`, then add this property to `LANDING_COPY` while leaving the existing top-level fields untouched:

```ts
hero: {
  eyebrow: "TouriQR · QR tabanlı kültürel keşif platformu",
  headline: ["Şehri okut.", "Hikâyenin içine gir."],
  explanation:
    "TouriQR; kültürel durakları QR ile açılan 3B hikâyelere, ilgiye göre seçilebilen rotalara ve bulunduğun yeri bilen yapay zekâ rehberine dönüştürür.",
  accessProof: ["Uygulama yok", "Hesap yok", "QR ile anında açılır"],
  primaryCta: "Kaleiçi deneyimini aç",
  liveProof: "İlk canlı deneyim · Kaleiçi, Antalya",
  secondaryCta: "Platform nasıl çalışır?",
  support: "Telefon kamerası yeterli.",
},
```

- [ ] **Step 4: Run the focused content tests**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/landing-content.test.ts
```

Expected: PASS, including the unchanged route and GLB assertions.

- [ ] **Step 5: Commit only the passing content contract**

```bash
git add apps/web/src/features/landing/landing-content.ts apps/web/src/features/landing/landing-content.test.ts
git commit -m "feat: define Mediterranean Signal hero copy"
```

---

### Task 2: Generate and verify the deterministic QR asset

**Files:**
- Modify: `apps/web/package.json`
- Modify: `apps/web/pnpm-lock.yaml`
- Create: `apps/web/scripts/generate-hero-qr.mjs`
- Create: `apps/web/scripts/generate-hero-qr.test.ts`
- Create: `apps/web/public/images/landing/hadrian-route-qr.svg`

**Interfaces:**
- Consumes: exact payload `/experience/hadrian`.
- Produces: `buildHeroQrSvg(): Promise<string>` and the byte-stable static asset `/images/landing/hadrian-route-qr.svg`.

- [ ] **Step 1: Install build-time-only QR dependencies and add the generator command**

Run:

```bash
cd apps/web
pnpm add -D qrcode @types/qrcode
```

Add this script to `apps/web/package.json`:

```json
"generate:hero-qr": "node scripts/generate-hero-qr.mjs"
```

Do not add `qrcode` to `dependencies`; it must not enter the browser runtime.

- [ ] **Step 2: Write the generator test before the generator exists**

Create `apps/web/scripts/generate-hero-qr.test.ts`:

```ts
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  HERO_QR_OPTIONS,
  HERO_QR_PAYLOAD,
  buildHeroQrSvg,
} from "./generate-hero-qr.mjs";

describe("Hadrian hero QR", () => {
  it("encodes the exact route with error correction M and four-module margin", async () => {
    expect(HERO_QR_PAYLOAD).toBe("/experience/hadrian");
    expect(HERO_QR_OPTIONS.errorCorrectionLevel).toBe("M");
    expect(HERO_QR_OPTIONS.margin).toBe(4);

    const generated = await buildHeroQrSvg();
    const committed = await readFile(
      resolve(process.cwd(), "public/images/landing/hadrian-route-qr.svg"),
      "utf8",
    );

    expect(generated).toBe(committed);
    expect(generated).toContain("<svg");
    expect(generated).not.toContain("<image");
  });
});
```

If TypeScript requests a module declaration for `.mjs`, add this exact sibling file and stage it with this task:

```ts
// apps/web/scripts/generate-hero-qr.d.ts
export const HERO_QR_PAYLOAD: "/experience/hadrian";
export const HERO_QR_OPTIONS: {
  readonly type: "svg";
  readonly errorCorrectionLevel: "M";
  readonly margin: 4;
  readonly color: { readonly dark: "#171311"; readonly light: "#ffffff" };
};
export function buildHeroQrSvg(): Promise<string>;
```

- [ ] **Step 3: Run the test and verify the generator import fails**

Run:

```bash
cd apps/web
pnpm test -- scripts/generate-hero-qr.test.ts
```

Expected: FAIL because `generate-hero-qr.mjs` and the committed SVG do not exist.

- [ ] **Step 4: Implement the deterministic generator**

Create `apps/web/scripts/generate-hero-qr.mjs`:

```js
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

export const HERO_QR_PAYLOAD = "/experience/hadrian";
export const HERO_QR_OPTIONS = Object.freeze({
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 4,
  color: Object.freeze({
    dark: "#171311",
    light: "#ffffff",
  }),
});

export function buildHeroQrSvg() {
  return QRCode.toString(HERO_QR_PAYLOAD, HERO_QR_OPTIONS);
}

const invokedPath = process.argv[1];
if (invokedPath && fileURLToPath(import.meta.url) === invokedPath) {
  const outputUrl = new URL(
    "../public/images/landing/hadrian-route-qr.svg",
    import.meta.url,
  );
  const svg = await buildHeroQrSvg();
  await writeFile(outputUrl, svg, "utf8");
}
```

- [ ] **Step 5: Generate the asset and prove it is byte-stable**

Run:

```bash
cd apps/web
pnpm generate:hero-qr
pnpm test -- scripts/generate-hero-qr.test.ts
pnpm generate:hero-qr
git diff --exit-code -- public/images/landing/hadrian-route-qr.svg
```

Expected: the test passes and the second generation creates no diff.

- [ ] **Step 6: Commit the generator, lockfile, test, and SVG together**

```bash
git add apps/web/package.json apps/web/pnpm-lock.yaml apps/web/scripts/generate-hero-qr.mjs apps/web/scripts/generate-hero-qr.d.ts apps/web/scripts/generate-hero-qr.test.ts apps/web/public/images/landing/hadrian-route-qr.svg
git commit -m "feat: add deterministic Hadrian hero QR"
```

If `generate-hero-qr.d.ts` was unnecessary, omit only that path from `git add`.

---

### Task 3: Build the static server-rendered hero and exact responsive visual

**Files:**
- Create: `apps/web/src/features/landing/HeroSection.tsx`
- Create: `apps/web/src/features/landing/HeroSignalGraphic.tsx`
- Create: `apps/web/src/features/landing/hero.module.css`
- Create: `apps/web/src/features/landing/HeroSection.test.tsx`
- Modify: `apps/web/src/features/landing/LandingPage.tsx`
- Modify: `apps/web/src/features/landing/LandingPage.test.tsx`

**Interfaces:**
- Consumes: `LANDING_COPY.hero`, `/images/landing/hadrian-route-qr.svg`, the existing licensed photo, and existing routes `/experience/hadrian` and `#nasil-calisir`.
- Produces: `HeroSection(): JSX.Element`, `HeroSignalGraphic(): JSX.Element`, `data-mediterranean-hero`, `data-hero-enter`, `data-hero-photo`, `data-hero-signal-path`, `data-hero-target`, and `data-hero-browser-symbol`.

- [ ] **Step 1: Create a focused server-rendering test and replace stale parent-page hero assertions**

Create `HeroSection.test.tsx`:

```tsx
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./HeroSection";

describe("HeroSection", () => {
  it("keeps meaning and actions available without client JavaScript", () => {
    const html = renderToStaticMarkup(<HeroSection />);
    const primary = html.indexOf("Kaleiçi deneyimini aç");
    const live = html.indexOf("İlk canlı deneyim · Kaleiçi, Antalya");
    const secondary = html.indexOf("Platform nasıl çalışır?");

    expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1);
    expect(primary).toBeGreaterThan(-1);
    expect(live).toBeGreaterThan(primary);
    expect(secondary).toBeGreaterThan(live);
    expect(html).toContain('fetchpriority="high"');
    expect(html).toContain('loading="eager"');
    expect(html).toContain("Hadrian Kapısı · Görsel yüklenemedi");
    expect(html).toContain("/images/landing/hadrian-route-qr.svg");
    expect(html).toContain("Hadrian Kapısı");
    expect(html).toContain("Kaleiçi · Canlı rota");
    expect(html).toContain("M.S. 130");
    expect(html).toContain("Pamphylia");
    expect(html).toContain("36.89° N");
    expect(html).toContain("30.70° E");
    expect(html).not.toMatch(/canvas|data-destination-chapter|ANTALYA/);
  });
});
```

In `LandingPage.test.tsx`, retain tests for all sections below the hero, but replace tests that require `ANTALYA`, four destination chapters, legacy product signals, archival overlays, or `createHeroEntrance` with this test:

```tsx
it("renders the approved hero in the binding mobile DOM order", () => {
  const html = renderToStaticMarkup(<LandingPage />);
  const start = html.indexOf('data-mediterranean-hero="true"');
  const end = html.indexOf("</section>", start);
  const hero = html.slice(start, end);
  const orderedCopy = [
    "TouriQR · QR tabanlı kültürel keşif platformu",
    "Şehri okut.",
    "Hikâyenin içine gir.",
    "TouriQR; kültürel durakları QR ile açılan 3B hikâyelere",
    "Uygulama yok",
    "Hesap yok",
    "QR ile anında açılır",
    "Kaleiçi deneyimini aç",
    "İlk canlı deneyim · Kaleiçi, Antalya",
    "Platform nasıl çalışır?",
    "Telefon kamerası yeterli.",
    'data-hero-visual="hadrian-signal"',
  ];

  expect(start).toBeGreaterThan(-1);
  expect(hero.match(/<h1(?:\s|>)/g)).toHaveLength(1);
  expect(hero).toContain('href="/experience/hadrian"');
  expect(hero).toContain('href="#nasil-calisir"');
  expect(hero).toContain("Fotoğraf: Joe Wallace · CC BY-SA 2.0");
  expect(hero).toContain(
    "Fiziksel duraktaki QR kod, TouriQR deneyimini telefon tarayıcısında açar.",
  );

  let cursor = -1;
  for (const value of orderedCopy) {
    const next = hero.indexOf(value, cursor + 1);
    expect(next, value).toBeGreaterThan(cursor);
    cursor = next;
  }

  expect(hero).not.toMatch(/ANTALYA|data-destination-chapter|<canvas|WebGL/);
});
```

Also update the document-shell assertion to expect `Şehri okut.` and `Hikâyenin içine gir.` instead of the legacy headline; keep the assertion that there is exactly one page `h1`.

- [ ] **Step 2: Run the new and parent-page tests to verify the component is absent**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/HeroSection.test.tsx src/features/landing/LandingPage.test.tsx
```

Expected: FAIL because `HeroSection.tsx` does not exist and the parent page still renders the legacy hero.

- [ ] **Step 3: Implement the semantic signal graphic**

Create `HeroSignalGraphic.tsx` with three breakpoint-specific connector SVGs and HTML endpoints:

```tsx
import styles from "./hero.module.css";

function BrowserSymbols() {
  return (
    <span className={styles.browserSymbols}>
      <i data-hero-browser-symbol aria-hidden="true" />
      <i data-hero-browser-symbol aria-hidden="true" />
      <i data-hero-browser-symbol aria-hidden="true" />
    </span>
  );
}

export function HeroSignalGraphic() {
  return (
    <>
      <div className={styles.signalLayer} aria-hidden="true">
        <svg className={styles.connectorDesktop} viewBox="0 0 648 520">
          <path
            data-hero-signal-path
            pathLength="1"
            d="M522 106V260L344 324H240"
          />
        </svg>
        <svg className={styles.connectorTablet} viewBox="0 0 704 476">
          <path
            data-hero-signal-path
            pathLength="1"
            d="M590 128V372L368 436H264"
          />
        </svg>
        <svg className={styles.connectorMobile} viewBox="0 0 335 260">
          <path
            data-hero-signal-path
            pathLength="1"
            d="M291 66V180L192 224H120"
          />
        </svg>
        <span className={styles.target} data-hero-target>
          <i />
        </span>
        <span className={styles.qrTile}>
          <img src="/images/landing/hadrian-route-qr.svg" alt="" />
        </span>
        <span className={styles.browserCue}>
          <span className={styles.browserBar}>
            <i /><i /><i /><b>web</b>
          </span>
          <BrowserSymbols />
          <strong>Tarayıcıda açılır</strong>
        </span>
      </div>
      <p className={styles.srOnly}>
        Fiziksel duraktaki QR kod, TouriQR deneyimini telefon tarayıcısında açar.
      </p>
    </>
  );
}
```

The three connector SVGs are all in the DOM but CSS displays exactly one: mobile below `768px`, tablet from `768px` through `1023px`, and desktop at `1024px` and above.

- [ ] **Step 4: Implement the static `HeroSection`**

Create `HeroSection.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";
import hadrianPhoto from "../../../public/images/landing/hadrian-gate.jpg";
import { LANDING_COPY } from "./landing-content";
import { HeroSignalGraphic } from "./HeroSignalGraphic";
import styles from "./hero.module.css";

const EVIDENCE = [
  "Hadrian Kapısı",
  "Kaleiçi · Canlı rota",
  "M.S. 130",
  "Pamphylia",
  "36.89° N",
  "30.70° E",
] as const;

export function HeroSection() {
  const copy = LANDING_COPY.hero;

  return (
    <section
      className={styles.hero}
      id="deneyim"
      aria-labelledby="hero-title"
      data-mediterranean-hero
      data-hero-stage
      data-motion-section="hero"
    >
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-hero-enter>{copy.eyebrow}</p>
        <h1 id="hero-title" data-hero-enter>
          <span>{copy.headline[0]}</span>
          <span>{copy.headline[1]}</span>
        </h1>
        <p className={styles.explanation} data-hero-enter>{copy.explanation}</p>
        <ul className={styles.accessProof} aria-label="Erişim kolaylıkları" data-hero-enter>
          {copy.accessProof.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Link className={styles.primaryCta} href="/experience/hadrian" data-hero-enter>
          {copy.primaryCta}
          <span aria-hidden="true">↗</span>
        </Link>
        <p className={styles.liveProof} data-hero-enter>
          <span aria-hidden="true" />
          {copy.liveProof}
        </p>
        <a className={styles.secondaryCta} href="#nasil-calisir" data-hero-enter>
          {copy.secondaryCta}
        </a>
        <p className={styles.support} data-hero-enter>{copy.support}</p>
      </div>

      <figure
        className={styles.visual}
        data-hero-visual="hadrian-signal"
      >
        <div className={styles.photoFrame}>
          <span className={styles.photoFallback}>
            Hadrian Kapısı · Görsel yüklenemedi
          </span>
          <Image
            className={styles.photo}
            data-hero-photo
            src={hadrianPhoto}
            alt="Hadrian Kapısı’nın üç kemerli taş cephesi, Kaleiçi, Antalya."
            fill
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 648px"
          />
        </div>
        <HeroSignalGraphic />
        <figcaption className={styles.evidenceRail}>
          <span className={styles.evidenceItems}>
            {EVIDENCE.map((item) => <span key={item}>{item}</span>)}
          </span>
          <span className={styles.credit}>
            Fotoğraf: Joe Wallace ·{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/2.0/"
              rel="license"
            >
              CC BY-SA 2.0
            </a>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
```

- [ ] **Step 5: Implement the exact tokens, crop, geometry, and breakpoints in a hero-only CSS module**

Create `hero.module.css`. Start with these complete global tokens and base accessibility rules:

```css
.hero {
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
  box-sizing: border-box;
  position: relative;
  display: grid;
  width: 100%;
  min-width: 0;
  overflow: clip;
  color: var(--hero-fg);
  background: var(--hero-bg);
  font-family: var(--font-manrope), Manrope, ui-sans-serif, system-ui, sans-serif;
}

.hero *,
.hero *::before,
.hero *::after {
  box-sizing: border-box;
}

.hero a {
  min-width: 44px;
  min-height: 44px;
}

.hero a:focus-visible {
  outline: 3px solid var(--hero-focus);
  outline-offset: 3px;
}

.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

Then encode the normative geometry as explicit breakpoint rules:

```css
@media (max-width: 767px) {
  :global([data-landing-header]) {
    height: 48px;
    padding-top: 0;
    color: #171311;
    background: #fffdfb;
    backdrop-filter: none;
  }
  :global([data-landing-header] nav) {
    width: calc(100% - 40px);
    min-height: 48px;
  }
  .hero {
    grid-template-columns: minmax(0, 1fr);
    padding: 56px 20px 0;
  }
  .copy { display: contents; }
  .eyebrow { height: 20px; margin: 0 0 4px; font: 800 11px/20px var(--font-manrope); letter-spacing: .06em; }
  .hero h1 { height: 76px; margin: 0 0 8px; font: 800 36px/38px var(--font-manrope); letter-spacing: -.04em; }
  .hero h1 span { display: block; }
  .explanation { max-width: 335px; height: 88px; margin: 0 0 8px; overflow: visible; font: 500 16px/22px var(--font-manrope); letter-spacing: -.01em; }
  .accessProof { display: flex; align-items: center; gap: 0; height: 44px; margin: 0 0 8px; padding: 0; list-style: none; font: 800 11px/16px var(--font-manrope); }
  .accessProof li + li::before { content: "·"; padding: 0 6px; color: var(--hero-line); }
  .primaryCta { display: flex; align-items: center; justify-content: space-between; height: 44px; margin: 0 0 4px; padding: 0 16px; color: #fff; background: var(--hero-accent); text-decoration: none; font: 800 15px/20px var(--font-manrope); }
  .liveProof { display: flex; align-items: center; height: 20px; margin: 0 0 4px; font: 700 12px/20px var(--font-manrope); }
  .liveProof span { width: 7px; height: 7px; margin-right: 8px; background: var(--hero-accent); border-radius: 50%; }
  .secondaryCta { display: flex; align-items: center; height: 44px; margin: 0 0 8px; padding: 0 16px; border: 1px solid var(--hero-fg); color: var(--hero-fg); text-decoration: none; font: 800 15px/20px var(--font-manrope); }
  .support { height: 20px; margin: 0; color: var(--hero-muted); font: 600 12px/20px var(--font-manrope); }
  .visual { position: relative; width: 100%; height: auto; min-width: 0; margin: 8px 0 0; padding: 0; }
  .photoFrame { position: relative; width: 100%; height: 188px; overflow: hidden; background: #fff; }
  .photo { z-index: 1; inset: auto !important; top: 0 !important; right: auto !important; bottom: auto !important; left: -9.3458% !important; width: 119.6269% !important; height: 120% !important; max-width: none; object-fit: fill; filter: saturate(.82) contrast(.94) brightness(.98); }
  .photoFallback { position: absolute; inset: 0; display: grid; place-items: center; color: var(--hero-fg); background: #fff; font: 700 12px/20px var(--font-manrope); }
  .signalLayer { position: absolute; top: 0; left: 0; width: 100%; height: 260px; z-index: 3; pointer-events: none; }
  .connectorMobile { display: block; }
  .connectorTablet, .connectorDesktop { display: none; }
  .signalLayer svg { position: absolute; inset: 0; width: 100%; height: 260px; overflow: visible; }
  .signalLayer path { fill: none; stroke: var(--hero-accent); stroke-width: 3; vector-effect: non-scaling-stroke; }
  .target { position: absolute; left: calc(86.8657% - 12px); top: 54px; width: 24px; height: 24px; border: 3px solid var(--hero-accent); border-radius: 50%; background: #fff; }
  .target i { position: absolute; inset: 7px; border-radius: 50%; background: var(--hero-accent); }
  .qrTile { position: absolute; left: 40.597%; top: 196px; width: 56px; height: 56px; padding: 4px; background: #fff; outline: 3px solid var(--hero-accent); }
  .qrTile img { display: block; width: 100%; height: 100%; }
  .browserCue { position: absolute; left: 0; top: 196px; width: 120px; height: 56px; border: 1px solid var(--hero-fg); background: #fff; }
  .evidenceRail { display: flex; flex-wrap: wrap; gap: 4px 10px; min-height: 72px; margin-top: 72px; padding: 8px 0; border-block: 1px solid var(--hero-line); background: #fff; font: 700 11px/16px var(--font-manrope); }
}

@media (max-width: 374px) {
  :global([data-landing-header] nav) { width: calc(100% - 32px); }
  .hero { padding-inline: 16px; }
  .explanation { height: auto; }
  .visual { height: auto; }
}

@media (min-width: 768px) and (max-width: 1023px) {
  :global([data-landing-header]) {
    height: 64px;
    padding-top: 0;
    background: #fffdfb;
  }
  :global([data-landing-header] nav) { min-height: 64px; }
  .hero { grid-template-columns: minmax(0, 704px); justify-content: center; padding: 96px 32px 32px; }
  .copy { max-width: 640px; }
  .visual { position: relative; width: 704px; height: auto; margin: 32px 0 0; padding: 0; }
  .photoFrame { position: relative; width: 704px; height: 396px; overflow: hidden; background: #fff; }
  .photo { inset: auto !important; top: 0 !important; right: auto !important; bottom: auto !important; left: -5.5556% !important; width: 111.1111% !important; height: 111.1111% !important; max-width: none; object-fit: fill; filter: saturate(.82) contrast(.94) brightness(.98); }
  .signalLayer { position: absolute; inset: 0 auto auto 0; width: 704px; height: 476px; pointer-events: none; }
  .connectorTablet { display: block; }
  .connectorMobile, .connectorDesktop { display: none; }
  .target { left: 578px; top: 116px; }
  .qrTile { left: 304px; top: 404px; width: 64px; height: 64px; }
  .browserCue { left: 64px; top: 400px; width: 200px; height: 72px; }
  .evidenceRail { margin-top: 80px; }
}

@media (min-width: 769px) and (max-width: 1023px) {
  .photoFrame { aspect-ratio: 15 / 8; height: auto; }
  .photo { left: -3.3333% !important; width: 106.6667% !important; height: 112.5% !important; }
}

@media (min-width: 1024px) {
  .hero { grid-template-columns: minmax(0, 1fr) minmax(0, 648px); column-gap: 24px; align-items: center; min-height: 760px; max-width: 1320px; margin-inline: auto; padding: 40px 0; overflow: visible; }
  .copy { max-width: 540px; }
  .visual { position: relative; width: 648px; height: 520px; margin: 0; }
  .photoFrame { position: absolute; inset: 0 0 auto; width: 648px; height: 324px; overflow: hidden; background: #fff; box-shadow: var(--hero-shadow-photo); }
  .photo { inset: auto !important; top: 0 !important; right: auto !important; bottom: auto !important; left: 0 !important; width: 100% !important; height: 112.5% !important; max-width: none; object-fit: fill; filter: saturate(.82) contrast(.94) brightness(.98); }
  .signalLayer { position: absolute; inset: 0; width: 648px; height: 520px; pointer-events: none; }
  .connectorDesktop { display: block; }
  .connectorMobile, .connectorTablet { display: none; }
  .target { left: 510px; top: 94px; }
  .qrTile { left: 280px; top: 292px; width: 64px; height: 64px; }
  .browserCue { left: 64px; top: 282px; width: 176px; height: 84px; }
  .evidenceRail { position: absolute; left: 0; top: 412px; display: flex; flex-wrap: wrap; align-content: center; width: 648px; min-height: 72px; padding: 8px 16px; border-block: 1px solid var(--hero-line); background: #fff; }
}

@media (min-width: 1024px) and (max-width: 1439px) {
  .hero { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 20px; padding-inline: 32px; }
  .copy { grid-column: 1 / span 6; }
  .visual { grid-column: 7 / -1; width: 100%; height: 480px; transform-origin: top left; }
  .photoFrame { width: 100%; height: auto; aspect-ratio: 2 / 1; }
  .signalLayer { width: 100%; height: 100%; }
  .signalLayer svg { width: 100%; height: 100%; }
  .target { left: calc(80.5556% - 12px); top: calc(20.3846% - 12px); }
  .qrTile { left: 43.2099%; top: 56.1538%; width: 56px; height: 56px; }
  .browserCue { left: 9.8765%; top: 54.2308%; width: 152px; height: 76px; }
  .evidenceRail { top: 79.2308%; width: 100%; }
}
```

Place these base component rules before the media queries:

```css
.copy {
  position: relative;
  z-index: 2;
}

.eyebrow,
.explanation,
.liveProof,
.support {
  padding: 0;
}

.eyebrow {
  color: var(--hero-accent);
  text-transform: uppercase;
}

.hero h1 {
  color: var(--hero-fg);
}

.accessProof {
  color: var(--hero-fg);
}

.primaryCta:hover {
  background: var(--hero-accent-hover);
}

.secondaryCta:hover {
  color: #fff;
  background: var(--hero-fg);
}

.visual {
  position: relative;
  z-index: 1;
}

.signalLayer svg {
  position: absolute;
  inset: 0;
  overflow: visible;
}

.signalLayer path {
  fill: none;
  stroke: var(--hero-accent);
  stroke-width: 3;
  vector-effect: non-scaling-stroke;
}

.target,
.qrTile,
.browserCue {
  position: absolute;
}

.target {
  width: 24px;
  height: 24px;
  border: 3px solid var(--hero-accent);
  border-radius: 50%;
  background: #fff;
}

.target i {
  position: absolute;
  inset: 7px;
  border-radius: 50%;
  background: var(--hero-accent);
}

.qrTile {
  padding: 4px;
  background: #fff;
  outline: 3px solid var(--hero-accent);
}

.qrTile img {
  display: block;
  width: 100%;
  height: 100%;
}

.browserCue {
  display: grid;
  grid-template-rows: 18px 1fr auto;
  overflow: hidden;
  border: 1px solid var(--hero-fg);
  color: var(--hero-fg);
  background: #fff;
}

.browserBar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  padding: 0 6px;
  border-bottom: 1px solid var(--hero-line);
}

.browserBar i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--hero-muted);
}

.browserBar b {
  flex: 1;
  height: 8px;
  margin-left: 3px;
  padding-left: 4px;
  color: var(--hero-muted);
  background: var(--hero-surface-strong);
  font: 700 7px/8px var(--font-manrope);
}

.browserSymbols {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  align-items: center;
  padding: 5px 8px 2px;
}

.browserSymbols i {
  display: block;
  height: 12px;
  border: 1px solid var(--hero-fg);
  border-top-color: transparent;
  background: transparent;
}

.browserCue strong {
  padding: 0 8px 4px;
  font: 800 8px/10px var(--font-manrope);
  white-space: nowrap;
}

.evidenceRail {
  color: var(--hero-fg);
}

.evidenceItems {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
}

.evidenceItems > span + span::before {
  content: "·";
  margin-right: 10px;
  color: var(--hero-accent);
}

.credit {
  display: block;
  width: 100%;
  color: var(--hero-muted);
}

.credit a {
  display: inline-flex;
  align-items: center;
  color: inherit;
}
```

Use these exact non-mobile typography and spacing rules; do not use `clamp()` for normative type:

```css
@media (min-width: 768px) {
  .eyebrow {
    margin: 0 0 12px;
    font: 800 12px/20px var(--font-manrope);
    letter-spacing: .06em;
  }

  .hero h1 {
    margin: 0 0 16px;
    font: 800 52px/54px var(--font-manrope);
    letter-spacing: -.04em;
  }

  .hero h1 span {
    display: block;
  }

  .explanation {
    max-width: 620px;
    margin: 0 0 16px;
    font: 500 18px/28px var(--font-manrope);
    letter-spacing: -.01em;
  }

  .accessProof {
    display: flex;
    align-items: center;
    min-height: 44px;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
    font: 800 12px/18px var(--font-manrope);
  }

  .accessProof li + li::before {
    content: "·";
    padding: 0 8px;
    color: var(--hero-line);
  }

  .primaryCta,
  .secondaryCta {
    display: flex;
    align-items: center;
    width: fit-content;
    height: 44px;
    padding: 0 18px;
    font: 800 15px/20px var(--font-manrope);
    letter-spacing: -.01em;
    text-decoration: none;
  }

  .primaryCta {
    justify-content: space-between;
    gap: 24px;
    margin: 0 0 8px;
    color: #fff;
    background: var(--hero-accent);
  }

  .liveProof {
    display: flex;
    align-items: center;
    min-height: 20px;
    margin: 0 0 8px;
    font: 700 13px/20px var(--font-manrope);
  }

  .liveProof span {
    width: 7px;
    height: 7px;
    margin-right: 8px;
    border-radius: 50%;
    background: var(--hero-accent);
  }

  .secondaryCta {
    margin: 0 0 8px;
    border: 1px solid var(--hero-fg);
    color: var(--hero-fg);
  }

  .support {
    margin: 0;
    color: var(--hero-muted);
    font: 600 13px/20px var(--font-manrope);
  }
}

@media (min-width: 1024px) and (max-width: 1439px) {
  .hero h1 {
    font: 800 42px/46px var(--font-manrope);
    letter-spacing: -.04em;
  }

  .explanation {
    font: 500 17px/26px var(--font-manrope);
    letter-spacing: -.01em;
  }
}

@media (min-width: 1440px) {
  .hero h1 {
    font: 800 56px/58px var(--font-manrope);
    letter-spacing: -.04em;
  }

  .explanation {
    font: 500 18px/28px var(--font-manrope);
    letter-spacing: -.01em;
  }
}
```

The browser bar is exactly `18px` high with three `4px` circles, a `web` label, three line-only body symbols, and visible `Tarayıcıda açılır`; it may not contain cards, navigation, map data, or controls. At `375px`, inspect the rendered product sentence and tune only its container width if needed: it must occupy no more than four `22px` lines without clipping, while its font remains `16px`.

- [ ] **Step 6: Replace only the legacy hero block in `LandingPage`**

In `LandingPage.tsx`:

1. Add `import { HeroSection } from "./HeroSection";`.
2. Delete `HERO_DESTINATIONS`, `HERO_PRODUCT_SIGNALS`, `DestinationControlContent`, and imports used only by them.
3. Replace the entire `<section id="deneyim" ...>...</section>` with `<HeroSection />`.
4. Do not edit any section beginning with `<section className={styles.platform}` or later.
5. Keep `LandingMotionClient` out of the new hero until Task 4.

- [ ] **Step 7: Run focused tests and verify the static hero**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/HeroSection.test.tsx src/features/landing/LandingPage.test.tsx src/features/landing/landing-content.test.ts
pnpm lint -- src/features/landing/HeroSection.tsx src/features/landing/HeroSignalGraphic.tsx
```

Expected: focused tests pass. If Next’s lint rule rejects the decorative QR `<img>`, add one localized `eslint-disable-next-line @next/next/no-img-element` with the comment `Static generated SVG must render at its exact module geometry`; do not convert it to a runtime QR component.

- [ ] **Step 8: Commit the static hero without staging downstream landing CSS changes**

```bash
git add apps/web/src/features/landing/HeroSection.tsx apps/web/src/features/landing/HeroSignalGraphic.tsx apps/web/src/features/landing/hero.module.css apps/web/src/features/landing/HeroSection.test.tsx apps/web/src/features/landing/LandingPage.tsx apps/web/src/features/landing/LandingPage.test.tsx
git commit -m "feat: build Mediterranean Signal hero"
```

---

### Task 4: Isolate one-shot hero motion and remove hero scroll pinning

**Files:**
- Create: `apps/web/src/features/landing/HeroMotionClient.tsx`
- Create: `apps/web/src/features/landing/HeroMotionClient.test.tsx`
- Modify: `apps/web/src/features/landing/HeroSection.tsx`
- Modify: `apps/web/src/features/landing/LandingMotionClient.tsx`
- Modify: `apps/web/src/features/landing/useHeroScroll.ts`
- Modify: `apps/web/src/features/landing/landing-motion-integration.test.tsx`

**Interfaces:**
- Consumes: Task 3 data attributes and existing below-fold motion selectors.
- Produces: `HeroMotionClient`, one-shot Web Animations, no hero `ScrollTrigger`, and preserved route/network/section entrance motion.

- [ ] **Step 1: Write a client-motion test that proves static fallback, reduced motion, and one-shot timing**

Create `HeroMotionClient.test.tsx` with happy-dom:

```tsx
// @vitest-environment happy-dom

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import HeroMotionClient from "./HeroMotionClient";

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

function installHero() {
  document.body.innerHTML = `
    <section data-mediterranean-hero>
      <p data-hero-enter></p><h1 data-hero-enter></h1>
      <img data-hero-photo>
      <path data-hero-signal-path></path>
      <span data-hero-target></span>
      <i data-hero-browser-symbol></i>
    </section>
    <div id="root"></div>
  `;
}

describe("HeroMotionClient", () => {
  it("does nothing when reduced motion is requested", async () => {
    installHero();
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
    } as MediaQueryList);
    const animate = vi.fn();
    Element.prototype.animate = animate;
    const root = createRoot(document.querySelector("#root")!);

    await act(async () => root.render(<HeroMotionClient />));

    expect(animate).not.toHaveBeenCalled();
    root.unmount();
  });

  it("animates existing visible nodes once without creating a scroll listener", async () => {
    installHero();
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: false,
    } as MediaQueryList);
    const cancel = vi.fn();
    const animate = vi.fn(() => ({ cancel }) as unknown as Animation);
    Element.prototype.animate = animate;
    const addEventListener = vi.spyOn(window, "addEventListener");
    const root = createRoot(document.querySelector("#root")!);

    await act(async () => root.render(<HeroMotionClient />));

    expect(animate).toHaveBeenCalled();
    expect(addEventListener).not.toHaveBeenCalledWith(
      "scroll",
      expect.any(Function),
      expect.anything(),
    );
    root.unmount();
    expect(cancel).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Add a failing integration assertion that the hero is never pinned or scrubbed**

In `landing-motion-integration.test.tsx`, remove expectations for hero progress, copy fading, pilot-signal movement, and header compaction. Add:

```ts
it("never creates a pinned or scrubbed hero timeline", async () => {
  const mounted = await mountHook({});

  expect(
    motionFakes.timelines.some(
      (timeline) =>
        timeline.config.scrollTrigger?.trigger?.matches("[data-hero-stage]") &&
        (timeline.config.scrollTrigger?.pin ||
          timeline.config.scrollTrigger?.scrub !== undefined),
    ),
  ).toBe(false);

  mounted.unmount();
});
```

Retain the route-path, platform-network, below-fold entrance, cleanup, and reduced-motion assertions; those are not hero behavior.

- [ ] **Step 3: Run the motion tests and confirm the old hook still creates a hero scroll timeline**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/HeroMotionClient.test.tsx src/features/landing/landing-motion-integration.test.tsx
```

Expected: FAIL because `HeroMotionClient` is absent and `useHeroScroll` still creates a pin/scrub timeline.

- [ ] **Step 4: Implement one-shot progressive enhancement with the Web Animations API**

Create `HeroMotionClient.tsx`:

```tsx
"use client";

import { useEffect } from "react";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function HeroMotionClient() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const root = document.querySelector<HTMLElement>(
      "[data-mediterranean-hero]",
    );
    if (!root) {
      return;
    }

    const animations: Animation[] = [];
    root.querySelectorAll<HTMLElement>("[data-hero-enter]").forEach((node, index) => {
      animations.push(
        node.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 420,
            delay: index * 40,
            easing: EASING,
            fill: "both",
          },
        ),
      );
    });

    const photo = root.querySelector<HTMLElement>("[data-hero-photo]");
    if (photo) {
      animations.push(
        photo.animate([{ opacity: 0.88 }, { opacity: 1 }], {
          duration: 480,
          easing: EASING,
          fill: "both",
        }),
      );
    }

    root.querySelectorAll<SVGPathElement>("[data-hero-signal-path]").forEach((path) => {
      animations.push(
        path.animate(
          [{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDashoffset: "0" }],
          { duration: 360, delay: 120, easing: EASING, fill: "both" },
        ),
      );
    });

    const target = root.querySelector<HTMLElement>("[data-hero-target]");
    if (target) {
      animations.push(
        target.animate(
          [{ opacity: 0, transform: "scale(.72)" }, { opacity: 1, transform: "scale(1)" }],
          { duration: 180, easing: EASING, fill: "both" },
        ),
      );
    }

    root.querySelectorAll<HTMLElement>("[data-hero-browser-symbol]").forEach((node, index) => {
      animations.push(
        node.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 180,
          delay: 480 + index * 60,
          easing: EASING,
          fill: "both",
        }),
      );
    });

    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  return null;
}
```

This code never adds scroll listeners, never sets an initial hidden class in CSS, and leaves the server HTML in its final readable state if JavaScript fails.

- [ ] **Step 5: Remove only hero pin/scrub behavior from the existing GSAP hook**

In `useHeroScroll.ts`:

1. Keep the nearest `[data-hero-stage]` lookup only to exclude the hero from `motionSections`.
2. Delete `copy`, `pilotSignal`, `header`, `writeProgress`, `updateHeader`, and `createScrollTimeline`.
3. Delete all three media blocks that call `createScrollTimeline`.
4. Remove hero/header writes from the reduced-motion and cleanup blocks.
5. Preserve `createPlatformNetworkTimeline`, `createRouteTimeline`, `createSectionEntrances`, and their cleanup exactly.
6. Remove `clampHeroProgress` and progress/invalidate imports and arguments when no longer referenced.

Reduce the hook interface to:

```ts
type LandingMotionRefs = {
  boundaryRef: RefObject<HTMLDivElement | null>;
};

export function useHeroScroll({ boundaryRef }: LandingMotionRefs) {
  // Existing route, platform, and below-fold section motion only.
}
```

Update `LandingMotionClient.tsx` accordingly:

```tsx
"use client";

import { useRef } from "react";
import { useHeroScroll } from "./useHeroScroll";
import styles from "./landing.module.css";

export default function LandingMotionClient() {
  const boundaryRef = useRef<HTMLDivElement>(null);
  useHeroScroll({ boundaryRef });

  return (
    <div
      ref={boundaryRef}
      className={styles.motionController}
      aria-hidden="true"
      data-landing-motion-controller
    />
  );
}
```

Update `HookHarness` and `mountHook` in `landing-motion-integration.test.tsx` to pass only `boundaryRef`; delete fake progress and invalidate arguments that no assertion uses.

- [ ] **Step 6: Mount both optional motion controllers inside the server hero**

Add these imports to `HeroSection.tsx`:

```ts
import HeroMotionClient from "./HeroMotionClient";
import LandingMotionClient from "./LandingMotionClient";
```

Render both directly before the closing `</section>`:

```tsx
<HeroMotionClient />
<LandingMotionClient />
```

Both components return either `null` or an `aria-hidden` boundary; neither changes semantic reading order.

- [ ] **Step 7: Make reduced motion explicitly static in hero CSS**

Append to `hero.module.css`:

```css
@media (prefers-reduced-motion: reduce) {
  .hero *,
  .hero *::before,
  .hero *::after {
    animation: none !important;
    scroll-behavior: auto !important;
    transition: none !important;
  }

  .hero [data-hero-enter],
  .hero [data-hero-photo],
  .hero [data-hero-signal-path],
  .hero [data-hero-target],
  .hero [data-hero-browser-symbol] {
    opacity: 1 !important;
    transform: none !important;
    stroke-dashoffset: 0 !important;
  }
}
```

- [ ] **Step 8: Run focused motion, hero, and parent-page tests**

Run:

```bash
cd apps/web
pnpm test -- src/features/landing/HeroMotionClient.test.tsx src/features/landing/landing-motion-integration.test.tsx src/features/landing/HeroSection.test.tsx src/features/landing/LandingPage.test.tsx
```

Expected: PASS; fake GSAP timelines still cover the route/network sections, and none pins or scrubs the hero.

- [ ] **Step 9: Commit motion isolation**

```bash
git add apps/web/src/features/landing/HeroMotionClient.tsx apps/web/src/features/landing/HeroMotionClient.test.tsx apps/web/src/features/landing/HeroSection.tsx apps/web/src/features/landing/LandingMotionClient.tsx apps/web/src/features/landing/useHeroScroll.ts apps/web/src/features/landing/landing-motion-integration.test.tsx apps/web/src/features/landing/hero.module.css
git commit -m "feat: isolate accessible hero motion"
```

---

### Task 5: Verify the complete hero in browsers, accessibility modes, and production

**Files:**
- Modify only if verification finds a defect: `apps/web/src/features/landing/HeroSection.tsx`
- Modify only if verification finds a defect: `apps/web/src/features/landing/HeroSignalGraphic.tsx`
- Modify only if verification finds a defect: `apps/web/src/features/landing/HeroMotionClient.tsx`
- Modify only if verification finds a defect: `apps/web/src/features/landing/hero.module.css`
- Create: `output/playwright/hero-mediterranean-signal-375x812.png`
- Create: `output/playwright/hero-mediterranean-signal-768.png`
- Create: `output/playwright/hero-mediterranean-signal-1024.png`
- Create: `output/playwright/hero-mediterranean-signal-1440.png`

**Interfaces:**
- Consumes: the complete Tasks 1–4 hero and the approved visual specification.
- Produces: viewport evidence, accessibility/performance acceptance, a clean full test/lint/build run, and a final defect-fix commit only when needed.

- [ ] **Step 1: Start the app on the required port and confirm the correct worktree serves it**

Run:

```bash
cd apps/web
pnpm dev -- --port 3000
```

Open `http://localhost:3000/`. Confirm the source is the current worktree by checking that the hero headline is `Şehri okut.` and there is no giant `ANTALYA`.

- [ ] **Step 2: Capture the four binding visual breakpoints**

At initial scroll position capture:

```text
375×812  → output/playwright/hero-mediterranean-signal-375x812.png
768×1024 → output/playwright/hero-mediterranean-signal-768.png
1024×768 → output/playwright/hero-mediterranean-signal-1024.png
1440×900 → output/playwright/hero-mediterranean-signal-1440.png
```

At `375×812`, measure these bounding boxes in browser evaluation:

```js
const rect = (selector) => {
  const node = document.querySelector(selector);
  if (!node) throw new Error(`Missing ${selector}`);
  const box = node.getBoundingClientRect();
  return { top: box.top, bottom: box.bottom, width: box.width, height: box.height };
};

({
  hero: rect("[data-mediterranean-hero]"),
  primary: rect('a[href="/experience/hadrian"]'),
  secondary: rect('a[href="#nasil-calisir"]'),
  photo: rect("[data-hero-photo]"),
  target: rect("[data-hero-target]"),
  browser: rect("[data-mediterranean-hero] [class*='browserCue']"),
});
```

Acceptance: the header ends at `48px`; copy/support ends no later than `456px`; photo begins by `464px`, has at least `188px` visible height, and both target and browser endpoint are fully visible before `812px`. Primary CTA precedes live proof, which precedes secondary CTA.

- [ ] **Step 3: Verify keyboard, screen reader order, reduced motion, and 200% zoom**

For each check, use the real browser:

1. Tab from the address bar; every hero link receives the un-clipped blue focus outline and a `44px` minimum target.
2. Inspect the accessibility tree: one page `h1`; meaningful photo alt; the QR/browser cue is hidden; the adjacent mechanism sentence is present.
3. Emulate `prefers-reduced-motion: reduce`, reload, and verify final opacity/position immediately with no connector dash animation or transform.
4. At `320px` width and 200% browser zoom, verify no horizontal scrollbar, clipped copy, overlap, hidden CTA, or focus trap.
5. Disable JavaScript and reload; copy, both CTAs, photo, QR, connector, browser cue, evidence, and fallback text remain in the HTML/CSS composition.
6. Block `hadrian-gate.jpg`; the reserved white fallback reads `Hadrian Kapısı · Görsel yüklenemedi` while metadata and browser cue remain.

- [ ] **Step 4: Verify content, crop, and exact visual exclusions**

Check all four screenshots against the approved spec:

- red appears only on the primary CTA, live dot, connector, target, QR frame, and small evidence accents;
- no paragraph is red;
- no border control has a decorative shadow;
- desktop photo is `648×324` inside a `648×520` field at `1440px`;
- `768px` photo is `704×396`;
- photo filter is exactly `saturate(0.82) contrast(0.94) brightness(0.98)`;
- evidence order is Hadrian → live route → M.S. 130 → Pamphylia → latitude → longitude;
- the browser is generic, labeled `web` and `Tarayıcıda açılır`, with only three line symbols;
- no `ANTALYA`, destination rail, canvas, fake phone, native-app chrome, glass card, pin, scrub, parallax, or photo zoom appears.

- [ ] **Step 5: Run focused and full automated verification**

Run:

```bash
cd apps/web
pnpm test -- scripts/generate-hero-qr.test.ts src/features/landing/landing-content.test.ts src/features/landing/HeroSection.test.tsx src/features/landing/HeroMotionClient.test.tsx src/features/landing/LandingPage.test.tsx src/features/landing/landing-motion-integration.test.tsx
pnpm test
pnpm lint
pnpm build
```

Expected: all commands exit `0`. The previously stale `createHeroEntrance` assertion has been intentionally replaced, so `pnpm test` must not retain the old 32/33 baseline.

- [ ] **Step 6: Check production output for the LCP image and runtime bundle**

Serve the production build and inspect the home page network:

```bash
cd apps/web
pnpm start -- --port 3000
```

Acceptance:

- the Hadrian image request begins at high fetch priority and has a correctly sized `srcset`;
- no `qrcode` code appears in client chunks;
- the landing hero loads no Three.js/R3F/WebGL chunk;
- Lighthouse or equivalent reports LCP `≤2.5s` and CLS `≤0.05` under a representative mobile profile.

- [ ] **Step 7: Fix only verified defects, rerun the affected check, and commit**

For every defect, first add or tighten the nearest focused test, observe it fail, make the smallest correction in the four allowed hero files, and rerun that test plus the relevant browser viewport.

When every acceptance check is green:

```bash
git add apps/web/src/features/landing/HeroSection.tsx apps/web/src/features/landing/HeroSignalGraphic.tsx apps/web/src/features/landing/HeroMotionClient.tsx apps/web/src/features/landing/hero.module.css output/playwright/hero-mediterranean-signal-375x812.png output/playwright/hero-mediterranean-signal-768.png output/playwright/hero-mediterranean-signal-1024.png output/playwright/hero-mediterranean-signal-1440.png
git commit -m "test: verify Mediterranean Signal hero"
```

If no production file changed, commit only the four screenshots with the same message. Before committing, run `git status --short` and confirm no unrelated dirty file is staged.
