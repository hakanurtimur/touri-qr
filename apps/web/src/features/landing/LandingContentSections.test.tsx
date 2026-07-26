import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ClosingSection } from "./ClosingSection";
import { ExchangeSection } from "./ExchangeSection";
import { KaleiciAtlasSection } from "./KaleiciAtlasSection";
import {
  LANDING_EXCHANGE,
  LANDING_FLOW,
  LANDING_ROUTES,
  LANDING_SECTION_COPY,
  PILOT_STOPS,
} from "./landing-content";
import { OperatorSignalsSection } from "./OperatorSignalsSection";
import { RoutesSection } from "./RoutesSection";

const stylesheetPath = resolve(
  process.cwd(),
  "src/features/landing/landing-content-sections.module.css",
);

function readStylesheet() {
  return existsSync(stylesheetPath)
    ? readFileSync(stylesheetPath, "utf8")
    : "";
}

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

function renderChapters() {
  return renderToStaticMarkup(
    <>
      <ExchangeSection />
      <RoutesSection />
      <KaleiciAtlasSection />
      <OperatorSignalsSection />
      <ClosingSection />
    </>,
  );
}

function getSection(html: string, sectionName: string) {
  const section = html.match(
    new RegExp(
      `<section\\b(?=[^>]*data-content-section="${sectionName}")[^>]*>[\\s\\S]*?</section>`,
    ),
  )?.[0];

  expect(section, `${sectionName} section should be present`).toBeDefined();

  return section ?? "";
}

function getRouteArticle(section: string, routeId: string) {
  const article = section.match(
    new RegExp(
      `<article\\b(?=[^>]*data-route-id="${routeId}")[^>]*>[\\s\\S]*?</article>`,
    ),
  )?.[0];

  expect(article, `${routeId} route should be present`).toBeDefined();

  return article ?? "";
}

function decodeStaticText(markup: string) {
  return markup.replaceAll("&#x27;", "'");
}

function getPilotStopName(stopId: string) {
  const stop = PILOT_STOPS.find(({ id }) => id === stopId);

  expect(stop, `${stopId} should resolve to a pilot stop`).toBeDefined();

  return stop?.name ?? "";
}

function expectInOrder(html: string, labels: readonly string[]) {
  let previousIndex = -1;

  for (const label of labels) {
    const index = html.indexOf(label);

    expect(index, `${label} should be present`).toBeGreaterThan(previousIndex);
    previousIndex = index;
  }
}

describe("LandingContentSections", () => {
  it("defines the shared editorial palette and static responsive states", () => {
    const css = readStylesheet();

    expect(css).toMatch(/--content-progress:\s*1/);
    expect(css).toContain("#071a20");
    expect(css).toContain("#f7f3ea");
    expect(css).toContain("#d5334e");
    expect(css).toContain("#0a6f74");
    expect(css).toMatch(/@media \(max-width: 899px\)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(css).not.toMatch(/position:\s*sticky/);
  });

  it("gives intermediate route bands shrinkable two-row editorial tracks", () => {
    const css = readStylesheet();
    const intermediate = getCssBlock(
      css,
      "@media (min-width: 900px) and (max-width: 1199px)",
    );

    expect(intermediate).toMatch(
      /\.routeBand[\s\S]*?grid-template-columns:\s*minmax\(0,\s*[^)]+\)\s+minmax\(0,\s*[^)]+\)/,
    );
    expect(intermediate).toMatch(
      /grid-template-areas:\s*"duration name"\s*"intent stops"/,
    );
    expect(intermediate).toMatch(
      /\.routeItem:nth-child\(even\)\s+\.routeBand/,
    );
  });

  it("keeps closing credits readable and tappable in the mobile flow", () => {
    const css = readStylesheet();
    const mobile = getCssBlock(css, "@media (max-width: 899px)");

    expect(mobile).toMatch(
      /\.closingCredit\s*\{[\s\S]*?font-size:\s*(?:1rem|(?:1[6-9]|[2-9]\d)px)/,
    );
    expect(mobile).toMatch(
      /\.closingFooter\s*\{[\s\S]*?font-size:\s*(?:1rem|(?:1[6-9]|[2-9]\d)px)/,
    );
    expect(mobile).toMatch(
      /\.closingCredit\s+a[\s\S]*?min-height:\s*(?:44px|(?:4[5-9]|[5-9]\d)px)/,
    );
    expect(mobile).toMatch(
      /\.closingFooter\s+a[\s\S]*?min-height:\s*(?:44px|(?:4[5-9]|[5-9]\d)px)/,
    );
  });

  it("gives closing credit links a 44px target in the base flow", () => {
    const css = readStylesheet();
    const baseRule = getCssBlock(css, ".closingCredit a,");

    expect(baseRule).toMatch(/display:\s*inline-flex/);
    expect(baseRule).toMatch(/align-items:\s*center/);
    expect(baseRule).toMatch(/min-height:\s*44px/);
  });

  it("gives the exchange QR fallback a 44px desktop target", () => {
    const css = readStylesheet();
    const fallback = getCssBlock(css, ".exchangeQr figcaption a");

    expect(fallback).toMatch(/display:\s*inline-flex/);
    expect(fallback).toMatch(/align-items:\s*center/);
    expect(fallback).toMatch(/justify-content:\s*center/);
    expect(fallback).toMatch(/min-height:\s*44px/);
    expect(fallback).toMatch(/padding:/);
  });

  it("styles the operator resolution as the causal line outcome", () => {
    const css = readStylesheet();
    const resolutionRule = getCssBlock(css, ".operatorResolution");
    const mobile = getCssBlock(css, "@media (max-width: 899px)");
    const reducedMotion = getCssBlock(
      css,
      "@media (prefers-reduced-motion: reduce)",
    );

    expect(resolutionRule).toMatch(/var\(--content-(?:ink|limestone|coral|sea)\)/);
    expect(resolutionRule).toMatch(
      /translate3d\([\s\S]*?(?:24px|calc\([\s\S]*?24px\))/,
    );
    expect(mobile).toMatch(
      /\.operatorResolution\s*\{[\s\S]*?font-size:\s*(?:1rem|max\(1rem,\s*16px\))/,
    );
    expect(reducedMotion).toMatch(
      /\.operatorResolution[\s\S]*?transform:\s*none/,
    );
  });

  it("uses only the approved palette and an ink focus ring on the atlas CTA", () => {
    const css = readStylesheet();
    const usedHexColours = new Set(
      [...css.matchAll(/#[\da-fA-F]{3,8}\b/g)].map(([colour]) =>
        colour.toLowerCase(),
      ),
    );

    expect([...usedHexColours].sort()).toEqual(
      ["#071a20", "#0a6f74", "#d5334e", "#f7f3ea", "#fff"].sort(),
    );
    expect(css).not.toContain("#031014");
    expect(css).not.toContain("#b9253e");
    expect(css).toMatch(
      /\.atlasCta:focus-visible\s*\{[\s\S]*?outline-color:\s*var\(--content-ink\)/,
    );
  });

  it("caps progress translation at 24px and shares one chapter root hook", () => {
    const css = readStylesheet();
    const translations = [
      ...css.matchAll(/transform:\s*translate3d\(([\s\S]*?)\);/g),
    ];

    expect(translations.length).toBeGreaterThan(0);

    for (const [, translation] of translations) {
      const pixelDistances = [
        ...translation.matchAll(/-?\d+(?:\.\d+)?px/g),
      ].map(([distance]) => Math.abs(Number.parseFloat(distance)));

      expect(pixelDistances.every((distance) => distance <= 24)).toBe(true);
    }

    for (const sectionName of [
      "exchange",
      "routes",
      "atlas",
      "operator",
      "closing",
    ]) {
      const opening = getSection(renderChapters(), sectionName).match(
        /<section\b[^>]*>/,
      )?.[0];

      expect(opening).toMatch(/class="[^"]*chapter[^"]*"/);
    }
  });

  it("preserves explicit ordered-list semantics through CSS resets", () => {
    const html = renderChapters();
    const orderedLists = html.match(/<ol\b[^>]*>/g) ?? [];

    expect(orderedLists).toHaveLength(7);

    for (const orderedList of orderedLists) {
      expect(orderedList).toContain('role="list"');
    }
  });

  it("attaches one composition system to every chapter and its signal path", () => {
    const html = renderChapters();
    const exchange = getSection(html, "exchange");
    const routes = getSection(html, "routes");
    const atlas = getSection(html, "atlas");
    const operator = getSection(html, "operator");
    const closing = getSection(html, "closing");

    expect(exchange).toMatch(
      /<section\b(?=[^>]*class="[^"]*exchange[^"]*")[^>]*>/,
    );
    expect(exchange).toMatch(/class="[^"]*exchangeQr[^"]*"/);
    expect(exchange).toMatch(/class="[^"]*exchangeFlow[^"]*"/);
    expect(exchange).toMatch(/class="[^"]*exchangeSignal[^"]*"/);

    expect(routes).toMatch(
      /<section\b(?=[^>]*class="[^"]*routes[^"]*")[^>]*>/,
    );
    expect(routes.match(/class="[^"]*routeBand[^"]*"/g)).toHaveLength(3);
    expect(routes).toMatch(/class="[^"]*routeTrace[^"]*"/);

    expect(atlas).toMatch(
      /<section\b(?=[^>]*class="[^"]*atlas[^"]*")[^>]*>/,
    );
    expect(
      atlas.match(/<article\b(?=[^>]*class="[^"]*atlasStop[^"]*")[^>]*>/g),
    ).toHaveLength(6);
    expect(atlas).toMatch(/class="[^"]*atlasRoute[^"]*"/);

    expect(operator).toMatch(
      /<section\b(?=[^>]*class="[^"]*operator[^"]*")[^>]*>/,
    );
    expect(operator.match(/class="[^"]*operatorSignal[^"]*"/g)).toHaveLength(
      4,
    );
    expect(operator).toMatch(/class="[^"]*operatorLine[^"]*"/);
    expect(operator).toMatch(/class="[^"]*operatorResolution[^"]*"/);

    expect(closing).toMatch(
      /<section\b(?=[^>]*class="[^"]*closing[^"]*")[^>]*>/,
    );
    expect(closing).toMatch(/class="[^"]*closingMedia[^"]*"/);
    expect(closing).toMatch(/class="[^"]*closingCta[^"]*"/);
  });

  it("renders the navigable chapters and visitor conversion paths", () => {
    const html = renderChapters();

    expect(html).toContain('id="nasil-calisir"');
    expect(html).toContain('id="rotalar"');
    expect(html).toContain('id="isletmeler"');
    expect(html).toContain('data-motion-section="atlas"');
    expect(html).toContain('href="/hotel/demo-hotel/plan?source=landing"');
    expect(html).toContain('href="/dashboard/demo-hotel"');
    expect(html).toContain('src="/api/demo-qr"');
    expect(html).toContain(LANDING_SECTION_COPY.operatorLead);
    expect(html).not.toMatch(
      /\b\d+(?:[.,]\d+)?\s*%|heat map|kişisel profil oluştur|ziyaretçi profili|profil çıkar/i,
    );
  });

  it("uses the approved B2B chapter hierarchy and keeps non-pilot locations planned", () => {
    const html = decodeStaticText(renderChapters());

    expect(html).toContain(
      "Misafir için sürtünmesiz. İşletme için karar bağlamı.",
    );
    expect(html).toContain("Üç niyet, tek hazır deneyim.");
    expect(html).toContain("Kaleiçi’nde altı 3B durak hazır.");
    expect(html).toContain("Kişisel profil değil, anonim karar bağlamı.");
    expect(html).toContain("Antalya için tasarlandı. Kaleiçi’nde hazır.");
    expect(html).toContain("Karar merkezini incele");
    expect(html).toContain("Demo Admin Dashboardu");
    expect(html).toContain("Kaleiçi misafir deneyimini aç");
    expect(html).toContain("Kaleiçi hazır pilot");
    expect(html).not.toMatch(/Konyaaltı hazır|Düden.{0,3}Lara hazır|Perge hazır|Termessos hazır|Side hazır/i);
  });

  it("keeps five labelled chapter roots in their approved order", () => {
    const html = renderChapters();
    const sectionNames = ["exchange", "routes", "atlas", "operator", "closing"];
    const sectionOpenings = html.match(/<section\b[^>]*>/g) ?? [];

    expect(html.match(/<section(?:\s|>)/g)).toHaveLength(5);
    expect(html.match(/<h2(?:\s|>)/g)).toHaveLength(5);

    expect(
      [...html.matchAll(/data-content-section="([^"]+)"/g)].map(
        (match) => match[1],
      ),
    ).toEqual(sectionNames);

    for (const [index, sectionName] of sectionNames.entries()) {
      const section = getSection(html, sectionName);
      const headingId = `${sectionName}-heading`;

      expect(sectionOpenings[index]).toContain(
        `data-content-section="${sectionName}"`,
      );
      expect(sectionOpenings[index]).toContain(
        `data-motion-section="${sectionName}"`,
      );
      expect(sectionOpenings[index]).toContain(`aria-labelledby="${headingId}"`);
      expect(section.match(/<h2(?:\s|>)/g)).toHaveLength(1);
      expect(section).toMatch(
        new RegExp(`<h2\\b(?=[^>]*id="${headingId}")[^>]*>`),
      );
    }
  });

  it("keeps the approved ordered discovery content within its chapters", () => {
    const html = renderChapters();
    const exchange = getSection(html, "exchange");
    const routes = getSection(html, "routes");
    const atlas = getSection(html, "atlas");
    const operator = getSection(html, "operator");

    expect(exchange).not.toContain("Keşif burada başlar.");
    expect(decodeStaticText(exchange)).toContain(
      LANDING_EXCHANGE.visitor.description,
    );
    expect(decodeStaticText(exchange)).toContain(
      LANDING_EXCHANGE.business.description,
    );
    expectInOrder(
      decodeStaticText(exchange),
      LANDING_FLOW.flatMap((step) => [step.label, step.description]),
    );
    expect(operator).toContain(LANDING_SECTION_COPY.operatorLead);

    expectInOrder(
      routes,
      LANDING_ROUTES.map(({ id }) => `data-route-id="${id}"`),
    );

    for (const routeExpectation of LANDING_ROUTES) {
      const route = getRouteArticle(routes, routeExpectation.id);
      const routeText = decodeStaticText(route);

      expect(routeText).toContain(routeExpectation.name);
      expect(routeText).toContain(routeExpectation.duration);
      expect(routeText).toContain(routeExpectation.intent);
      expectInOrder(
        routeText,
        routeExpectation.stopIds.map(getPilotStopName),
      );
    }

    expectInOrder(
      decodeStaticText(atlas),
      PILOT_STOPS.flatMap((stop) => [
        `data-stop-id="${stop.id}"`,
        stop.name,
        stop.description,
      ]),
    );

    expect(decodeStaticText(atlas)).toContain(
      LANDING_SECTION_COPY.atlasLead,
    );
    expect(atlas.match(/Hazır pilot · 3B durak/g)).toHaveLength(6);
    expect(atlas).not.toContain("Altı durağı 3B kontrol et.");
    expect(atlas).not.toContain("3B model hazır");
    expectInOrder(operator, [
      "Tarama sinyalleri",
      "Rota başlangıçları",
      "Durak etkileşimi",
      "Tamamlanma",
      LANDING_SECTION_COPY.operatorResolution,
    ]);
  });

  it("ships the lazy Antalya coast closing media with visible credit links", () => {
    const html = renderChapters();

    expect(html).toMatch(/<picture\b[^>]*>/);
    expect(html).toContain('srcSet="/images/landing/antalya-coast-768.avif');
    expect(html).toContain('srcSet="/images/landing/antalya-coast-768.webp');
    expect(html).toContain('src="/images/landing/antalya-coast-1280.webp"');
    expect(html).toContain('loading="lazy"');
    expect(html).toMatch(
      /<img\b(?=[^>]*src="\/images\/landing\/antalya-coast-1280\.webp")(?=[^>]*width="1920")(?=[^>]*height="1080")(?=[^>]*decoding="async")[^>]*>/,
    );
    expect(html).toContain(
      "Antalya kıyısı boyunca uzanan kent ve Akdeniz manzarası.",
    );
    expect(html).toContain("Engin Akyurt");
    expect(html).toContain('href="https://www.pexels.com/">Pexels</a>');
    expect(html).toContain(
      "https://www.pexels.com/photo/aerial-view-of-the-antalya-coast-20251333/",
    );
    expect(html).toContain('href="/photo-credits.txt"');
  });
});
