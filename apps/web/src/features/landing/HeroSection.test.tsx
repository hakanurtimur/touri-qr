import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./HeroSection";

const SHOWCASE_IMAGE_CANDIDATES = [768, 1280, 1920].flatMap((width) =>
  ["avif", "webp"].map(
    (format) => `kaleici-city-showcase-${width}.${format}`,
  ),
);
const SHOWCASE_PORTRAIT_CANDIDATES = [720, 1080].flatMap((width) =>
  ["avif", "webp"].map(
    (format) => `kaleici-city-showcase-portrait-${width}.${format}`,
  ),
);
const ALL_SHOWCASE_IMAGE_CANDIDATES = [
  ...SHOWCASE_IMAGE_CANDIDATES,
  ...SHOWCASE_PORTRAIT_CANDIDATES,
];

function getCssBlock(css: string, marker: string) {
  const markerIndex = css.indexOf(marker);

  expect(markerIndex, `${marker} should be present`).toBeGreaterThanOrEqual(0);

  const openingBrace = css.indexOf("{", markerIndex);
  let depth = 0;

  for (let index = openingBrace; index < css.length; index += 1) {
    if (css[index] === "{") {
      depth += 1;
    } else if (css[index] === "}") {
      depth -= 1;

      if (depth === 0) {
        return css.slice(openingBrace + 1, index);
      }
    }
  }

  throw new Error(`Unclosed CSS block for ${marker}`);
}

describe("HeroSection", () => {
  it("leads hotels to the dashboard while keeping guest onboarding and QR visible", () => {
    const html = renderToStaticMarkup(<HeroSection />);

    expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1);
    expect(html).toContain('data-city-showcase-hero="true"');
    expect(html).toContain("TouriQR Hotel Intelligence");
    expect(html).toContain("Misafir deneyimini Antalya’nın tamamına bağlayın.");
    expect(html).toContain(
      "Tek QR ile hesap gerektirmeyen bir misafir akışı açın; Antalya genelindeki statik tercih eşleşmelerini ve hazır Kaleiçi pilotunun anonim sinyallerini tek yerde değerlendirin.",
    );
    expect(html).toMatch(
      /<a\b[^>]*href="\/dashboard\/demo-hotel"[^>]*>[\s\S]*?Demo Admin Dashboardu[\s\S]*?<\/a>/,
    );
    expect(html).toMatch(
      /<a\b[^>]*href="\/hotel\/demo-hotel\/plan\?source=landing"[^>]*>[\s\S]*?Misafir deneyimini başlat[\s\S]*?<\/a>/,
    );
    expect(html).toContain('src="/api/demo-qr"');
    expect(html).toContain("Demo veri · Kaleiçi hazır pilot");
    expect(html).not.toMatch(/canlı AI|GPS takibi|kişisel profil|rezervasyon|gelir/i);
  });

  it("uses the official TouriQR mark on the dark hero surface", () => {
    const html = renderToStaticMarkup(<HeroSection />);

    expect(html).toContain('data-touriqr-logo="true"');
    expect(html).toContain(
      'src="/brand/touriqr-logo-horizontal-primary-dark.svg"',
    );
  });

  it("ships one authentic, responsive Kaleiçi photograph without dashboard decoration", () => {
    const html = renderToStaticMarkup(<HeroSection />);

    expect(html).toMatch(/fetch[Pp]riority="high"/);
    expect(html).toContain('loading="eager"');
    expect(html).toContain(
      "Kaleiçi’nin tarihi çatıları ve eski marina boyunca uzanan Antalya kıyısı.",
    );
    expect(html).toContain("Elaine Krige");
    expect(html).toContain("Pexels");
    expect(html).toContain(
      "https://www.pexels.com/photo/scenic-view-of-kaleici-harbor-in-antalya-turkiye-35389856/",
    );

    for (const candidate of SHOWCASE_IMAGE_CANDIDATES) {
      expect(html).toContain(`/images/landing/${candidate}`);
    }

    for (const candidate of SHOWCASE_PORTRAIT_CANDIDATES) {
      expect(html).toContain(`/images/landing/${candidate}`);
    }

    expect(html).not.toMatch(
      /data-hero-network-node|data-platform-network|Tarayıcıda açılır|Şehir[\s\S]*Sinyal[\s\S]*Deneyim/,
    );
  });

  it("keeps every responsive showcase image inside the transfer budget", () => {
    for (const candidate of ALL_SHOWCASE_IMAGE_CANDIDATES) {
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
  });

  it("keeps first-frame supporting copy at least 16px on mobile", () => {
    const css = readFileSync(
      resolve(process.cwd(), "src/features/landing/hero.module.css"),
      "utf8",
    );

    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.titleEyebrow,[\s\S]*?\.titleLead\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.valueDock p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
    expect(css).toMatch(
      /@media \(max-width: 374px\)[\s\S]*?\.valueDock p\s*\{[\s\S]*?font-size:\s*1rem/,
    );
  });

  it("keeps the dynamic QR scannable and its text fallback tappable", () => {
    const css = readFileSync(
      resolve(process.cwd(), "src/features/landing/hero.module.css"),
      "utf8",
    );
    const baseDock = getCssBlock(css, ".valueDock");
    const baseQr = getCssBlock(css, ".qrWindow");
    const baseQrImage = getCssBlock(css, ".qrWindow img");
    const fallback = getCssBlock(css, ".qrFallback");
    const intermediate = getCssBlock(css, "@media (min-width: 600px)");
    const desktop = getCssBlock(css, "@media (min-width: 900px)");

    expect(baseQrImage).toMatch(/width:\s*96px/);
    expect(baseQrImage).toMatch(/height:\s*96px/);
    expect(baseQr).toMatch(/width:\s*104px/);
    expect(baseQr).toMatch(/height:\s*104px/);
    expect(baseQr).toMatch(/padding:\s*4px/);
    expect(baseDock).toMatch(
      /grid-template-columns:\s*minmax\(0,\s*1fr\)/,
    );
    expect(intermediate).toMatch(
      /\.valueDock\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(140px,\s*160px\)\s+minmax\(0,\s*1fr\)/,
    );
    expect(intermediate).toMatch(
      /\.exchangeSignal\s*\{[\s\S]*?grid-template-columns:\s*1fr\s+minmax\(120px,\s*140px\)\s+1fr[\s\S]*?gap:\s*7px/,
    );
    expect(desktop).toMatch(
      /\.valueDock\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1\.1fr\)\s+minmax\(160px,\s*180px\)\s+minmax\(0,\s*0\.9fr\)/,
    );
    expect(desktop).toMatch(
      /\.exchangeSignal\s*\{[\s\S]*?grid-template-columns:\s*1fr\s+minmax\(128px,\s*148px\)\s+1fr[\s\S]*?gap:\s*10px/,
    );
    expect(desktop).toMatch(
      /\.qrWindow\s+img\s*\{[\s\S]*?width:\s*112px[\s\S]*?height:\s*112px/,
    );
    expect(desktop).toMatch(
      /\.qrWindow\s*\{[\s\S]*?width:\s*120px[\s\S]*?height:\s*120px/,
    );
    expect(fallback).toMatch(/display:\s*inline-flex/);
    expect(fallback).toMatch(/align-items:\s*center/);
    expect(fallback).toMatch(/justify-content:\s*center/);
    expect(fallback).toMatch(/min-height:\s*44px/);
    expect(fallback).toMatch(/padding:/);
  });
});
