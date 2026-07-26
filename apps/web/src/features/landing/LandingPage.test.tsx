import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";

const shellStylesheetPath = resolve(
  process.cwd(),
  "src/features/landing/landing-shell.module.css",
);

describe("LandingPage", () => {
  it("renders the approved header and seven ordered landing sections", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const header = html.slice(
      html.indexOf("<header"),
      html.indexOf("</header>") + 9,
    );
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>") + 7);
    const sectionOrder = [...main.matchAll(/<section\b[^>]*>/g)].map(
      ([section]) => {
        if (section.includes("data-city-showcase-hero")) return "hero";
        if (section.includes("data-antalya-showcase")) return "showcase";

        return section.match(/data-content-section="([^"]+)"/)?.[1];
      },
    );

    expect(html.slice(0, html.indexOf("<main")).match(/<header(?:\s|>)/g)).toHaveLength(1);
    expect(header.match(/<nav(?:\s|>)/g)).toHaveLength(1);
    expect(html.match(/<main(?:\s|>)/g)).toHaveLength(1);
    expect(sectionOrder).toEqual([
      "hero",
      "showcase",
      "exchange",
      "routes",
      "atlas",
      "operator",
      "closing",
    ]);
    expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1);
    expect(html).toContain("TouriQR");
    expect(html).toContain("Misafir deneyimini Antalya’nın tamamına bağlayın.");
    expect(html).toMatch(
      /<a\b[^>]*href="#ana-icerik"[^>]*>[\s\S]*?Ana içeriğe geç[\s\S]*?<\/a>/,
    );
    expect(html).toMatch(
      /<main\b[^>]*id="ana-icerik"[^>]*tabindex="-1"[^>]*>/,
    );
  });

  it("uses landing anchors and exposes the business dashboard as the prominent CTA", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const header = html.slice(
      html.indexOf("<header"),
      html.indexOf("</header>") + 9,
    );

    expect(html).toContain('data-landing-root="true"');
    expect(header).toContain('href="#deneyim"');
    expect(header).toContain('href="#rotalar"');
    expect(header).toContain('href="#isletmeler"');
    expect(header).toContain('href="/dashboard/demo-hotel"');
    expect(header).toContain("Demo Admin Dashboardu");
    expect(header).not.toContain('href="/hotel/demo-hotel/plan"');
    expect(header).not.toContain('href="/experience/hadrian"');
    expect(html).toContain('href="/hotel/demo-hotel/plan?source=landing"');
    expect(html.match(/data-touriqr-logo="true"/g)?.length).toBeGreaterThanOrEqual(3);
  });

  it("server-renders the mobile orientation menu between desktop navigation and actions", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const header = html.slice(
      html.indexOf("<header"),
      html.indexOf("</header>") + 9,
    );
    const desktopNavigationIndex = header.indexOf("Deneyim");
    const disclosureIndex = header.indexOf("<details");
    const navigationActionsIndex = header.indexOf("/dashboard/demo-hotel");
    const disclosure = header.slice(
      disclosureIndex,
      header.indexOf("</details>") + 10,
    );

    expect(disclosureIndex).toBeGreaterThan(desktopNavigationIndex);
    expect(navigationActionsIndex).toBeGreaterThan(disclosureIndex);
    expect(disclosure).toMatch(/<summary[^>]*>Menü<\/summary>/);
    expect(disclosure).toMatch(
      /href="#deneyim"[^>]*>Deneyim<\/a>[\s\S]*href="#rotalar"[^>]*>Rotalar<\/a>[\s\S]*href="#isletmeler"[^>]*>İşletmeler için<\/a>/,
    );
  });

  it("marks only Kaleiçi ready across the Antalya platform scope", () => {
    const html = renderToStaticMarkup(<LandingPage />);

    expect(html).toContain("Antalya genelinde deneyim için tek katman.");
    expect(html).toContain("Kaleiçi");
    expect(html).toContain("Hazır pilot");
    expect(html).toContain("Konyaaltı · Düden–Lara");
    expect(html).toContain("Konsept · Planlanıyor");
    expect(html).toContain("Perge · Termessos · Side");
    expect(html).toContain("Aday deneyim");
    expect(html).not.toMatch(
      /(?:Konyaaltı|Düden.{0,3}Lara|Perge|Termessos|Side)[\s\S]{0,30}(?:hazır|canlı|ölçülebilir)/i,
    );
  });

  it("keeps header navigation visible and mobile disclosure targets tappable", () => {
    const css = readFileSync(shellStylesheetPath, "utf8");

    expect(css).toMatch(
      /\.siteHeader\s*\{[\s\S]*?background:\s*var\(--shell-ink\)/,
    );
    expect(css).toMatch(
      /\.mobileNavigation\s*\{[\s\S]*?display:\s*none/,
    );
    expect(css).toMatch(
      /\.page\s+:where\(a,\s*button,\s*summary\):focus-visible/,
    );
    expect(css).toMatch(
      /@media \(max-width: 899px\)[\s\S]*?\.mobileNavigation\s*\{[\s\S]*?display:\s*block/,
    );
    expect(css).toMatch(
      /\.mobileNavigation\s+summary[\s\S]*?min-height:\s*44px/,
    );
    expect(css).toMatch(
      /\.mobileNavigation\s+a[\s\S]*?min-height:\s*44px/,
    );
  });

  it("does not leave fragment links pointing at deleted landing sections", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const fragmentTargets = [...html.matchAll(/href="#([^"]+)"/g)].map(
      (match) => match[1],
    );

    for (const target of fragmentTargets) {
      expect(html, target).toContain(`id="${target}"`);
    }
  });
});
