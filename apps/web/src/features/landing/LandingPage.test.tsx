import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";

const stylesheet = readFileSync(new URL("./landing.module.css", import.meta.url), "utf8");

function routeRow(html: string, id: string) {
  const start = html.indexOf(`data-route-row="${id}"`);
  const end = html.indexOf("</ol>", start);

  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);

  return html.slice(start, end);
}

function cssRule(selector: string) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = stylesheet.match(new RegExp(`${escapedSelector}\\s*\\{([^}]*)\\}`));

  expect(match, `Missing CSS rule for ${selector}`).not.toBeNull();
  return match?.[1] ?? "";
}

describe("LandingPage", () => {
  it("renders a semantic, focusable Antalya-first document shell", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>") + 9);
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>") + 7);

    expect(html.match(/<header(?:\s|>)/g)).toHaveLength(1);
    expect(header.match(/<nav(?:\s|>)/g)).toHaveLength(1);
    expect(html.match(/<main(?:\s|>)/g)).toHaveLength(1);
    expect(main.match(/<section(?:\s|>)/g)).toHaveLength(7);
    expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1);
    expect(html).toContain("Antalya&#x27;yı okut. Hikâyenin içine gir.");
    expect(html).toContain("İlk canlı deneyim: Kaleiçi");
    expect(html).not.toMatch(/heroCanvasLoading|data-hero-loading/);
    expect(html).toMatch(
      /<a\b[^>]*href="#ana-icerik"[^>]*>[\s\S]*?Ana içeriğe geç[\s\S]*?<\/a>/,
    );
    expect(html).toMatch(/<main\b[^>]*id="ana-icerik"[^>]*tabindex="-1"[^>]*>/);

    const ctaAnchors = [
      ...html.matchAll(
        /<a\b[^>]*href="\/experience\/hadrian"[^>]*>([\s\S]*?)<\/a>/g,
      ),
    ];
    expect(ctaAnchors.some((anchor) => anchor[1]?.includes("Rotayı keşfet"))).toBe(true);
  });

  it("renders exactly three route rows with durations and inline expansion status", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const routeRows = [...html.matchAll(/data-route-row="([^"]+)"/g)];

    expect(routeRows.map((match) => match[1])).toEqual([
      "quick-discovery",
      "history-culture",
      "photo-sunset",
    ]);

    const quick = routeRow(html, "quick-discovery");
    const history = routeRow(html, "history-culture");
    const photo = routeRow(html, "photo-sunset");

    expect(quick).toContain("Hızlı keşif");
    expect(quick).toContain("30–35 dk");
    expect(history).toContain("Tarih ve kültür");
    expect(history).toContain("60 dk");
    expect(photo).toContain("Fotoğraf ve gün batımı");
    expect(photo).toContain("60 dk");

    for (const row of [quick, history, photo]) {
      expect(row.match(/data-stop-status="(?:model-ready|expansion)"/g)).toHaveLength(4);
    }
    expect(quick.match(/Genişleyen içerik/g)).toBeNull();
    expect(history.match(/Genişleyen içerik/g)).toHaveLength(1);
    expect(photo.match(/Genişleyen içerik/g)).toHaveLength(1);
    expect(history).toMatch(
      /data-stop-status="expansion"[^>]*>[\s\S]*?Yivli Minare[\s\S]*?Genişleyen içerik/,
    );
    expect(photo).toMatch(
      /data-stop-status="expansion"[^>]*>[\s\S]*?Eski Marina[\s\S]*?Genişleyen içerik/,
    );
  });

  it("keeps wordmarks and the mobile scroll cue at least 44 by 44 pixels", () => {
    const wordmarkRule = cssRule(".wordmark");
    const scrollCueRule = cssRule(".scrollCue");

    expect(wordmarkRule).toMatch(/min-width:\s*44px/);
    expect(wordmarkRule).toMatch(/min-height:\s*44px/);
    expect(scrollCueRule).toMatch(/min-width:\s*44px/);
    expect(scrollCueRule).toMatch(/min-height:\s*44px/);
  });

  it("keeps chapter labels in sentence case and landing body copy at least one rem", () => {
    const chapterLabelRule = cssRule(".chapterLabel");

    expect(chapterLabelRule).toMatch(/letter-spacing:\s*normal/);
    expect(chapterLabelRule).toMatch(/text-transform:\s*none/);

    for (const selector of [
      ".stopCopy p",
      ".flowSteps p",
      ".signalList dd",
      ".footer p",
    ]) {
      expect(cssRule(selector), selector).toMatch(/font-size:\s*1rem/);
    }

    expect(stylesheet).toMatch(
      /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*520px\)[\s\S]*?\.heroPromise\s*\{[^}]*font-size:\s*1rem/,
    );
  });

  it("only restores the full short-landscape navigation at a safe width", () => {
    expect(stylesheet).toMatch(
      /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*520px\)\s*and\s*\(min-width:\s*720px\)/,
    );
  });
});
