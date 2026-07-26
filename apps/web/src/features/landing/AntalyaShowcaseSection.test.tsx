import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";

const LANDSCAPE_CANDIDATES = [768, 1280, 1920].flatMap((width) =>
  ["avif", "webp"].map((format) => `side-showcase-${width}.${format}`),
);
const PORTRAIT_CANDIDATES = [720, 1080].flatMap((width) =>
  ["avif", "webp"].map(
    (format) => `side-showcase-portrait-${width}.${format}`,
  ),
);
const PREVIEW_ALT_BY_CANDIDATE = {
  "side-preview.webp": "Side Antik Kenti’ndeki Apollon Tapınağı sütunları.",
  "perge-preview.webp": "Perge Antik Kenti’nin anıtsal çeşme kalıntıları.",
  "termessos-preview.webp":
    "Termessos Antik Kenti’nin dağlarla çevrili tiyatrosu.",
  "kaleici-preview.webp":
    "Antalya Kaleiçi’nin tarihi dokusu ve eski limanı.",
} as const;
const PREVIEW_CANDIDATES = Object.keys(PREVIEW_ALT_BY_CANDIDATE);

const ALL_FULL_SIZE_CANDIDATES = [
  ...LANDSCAPE_CANDIDATES,
  ...PORTRAIT_CANDIDATES,
];

function renderShowcase() {
  const html = renderToStaticMarkup(<LandingPage />);

  return (
    html.match(
      /<section\b(?=[^>]*data-antalya-showcase(?:="true")?)[^>]*>[\s\S]*?<\/section>/,
    )?.[0] ?? ""
  );
}

describe("AntalyaShowcaseSection", () => {
  it("renders Antalya's layered-destination story and the onboarding CTA", () => {
    const html = renderShowcase();

    expect(html).toMatch(/^<section\b[^>]*data-antalya-showcase(?:="true")?[^>]*>/);
    expect(html).toContain("Antalya genelinde deneyim için tek katman.");
    expect(html).toContain("Kaleiçi");
    expect(html).toContain("Hazır pilot");
    expect(html).toContain("Konyaaltı · Düden–Lara");
    expect(html).toContain("Konsept · Planlanıyor");
    expect(html).toContain("Perge · Termessos · Side");
    expect(html).toContain("Aday deneyim");
    expect(html).toContain("Side");
    expect(html).toContain("Perge");
    expect(html).toContain("Termessos");
    expect(html).toContain("Kaleiçi");
    expect(html).toContain(
      'href="/hotel/demo-hotel/plan?source=landing"',
    );
    expect(html).toContain("Kaleiçi misafir deneyimini aç");
  });

  it("uses one semantic heading and a lazy, responsive Side photograph", () => {
    const html = renderShowcase();

    expect(html.match(/<h2(?:\s|>)/g)).toHaveLength(1);
    expect(html).toMatch(
      /<img\b(?=[^>]*data-showcase-photo)(?=[^>]*loading="lazy")[^>]*>/,
    );
    expect(html).toContain("Ruby Ruby");
    expect(html).toContain("Pexels");
    expect(html).toContain(
      "https://www.pexels.com/photo/the-temple-of-apollo-in-side-turkey-9023469/",
    );

    for (const candidate of ALL_FULL_SIZE_CANDIDATES) {
      expect(html).toContain(`/images/landing/${candidate}`);
    }
  });

  it("keeps budgeted responsive Side assets and destination previews", () => {
    for (const candidate of ALL_FULL_SIZE_CANDIDATES) {
      const assetPath = resolve(
        process.cwd(),
        "public/images/landing",
        candidate,
      );

      expect(existsSync(assetPath), candidate).toBe(true);

      if (existsSync(assetPath)) {
        expect(statSync(assetPath).size, candidate).toBeLessThanOrEqual(
          300 * 1024,
        );
      }
    }

    for (const candidate of PREVIEW_CANDIDATES) {
      const assetPath = resolve(
        process.cwd(),
        "public/images/landing",
        candidate,
      );

      expect(existsSync(assetPath), candidate).toBe(true);

      if (existsSync(assetPath)) {
        expect(statSync(assetPath).size, candidate).toBeLessThanOrEqual(
          40 * 1024,
        );
      }
    }
  });

  it("keeps four photographic destination previews without carousel or dashboard UI", () => {
    const html = renderShowcase();
    const previewImages =
      html.match(/<img\b(?=[^>]*data-showcase-preview)[^>]*>/g) ?? [];

    expect(previewImages).toHaveLength(4);

    for (const candidate of PREVIEW_CANDIDATES) {
      const preview = previewImages.find((image) =>
        image.includes(`src="/images/landing/${candidate}"`),
      );

      expect(preview, candidate).toBeDefined();
      expect(preview, candidate).toContain(
        `alt="${PREVIEW_ALT_BY_CANDIDATE[candidate as keyof typeof PREVIEW_ALT_BY_CANDIDATE]}"`,
      );
    }

    expect(html).not.toMatch(
      /<button\b|data-carousel|carousel|data-dashboard|dashboard/i,
    );
  });
});
