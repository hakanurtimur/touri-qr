import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroSignalGraphic } from "./HeroSignalGraphic";

describe("HeroSignalGraphic QR handoff", () => {
  it("uses the origin-aware demo QR without legacy Hadrian routing claims", () => {
    const html = renderToStaticMarkup(<HeroSignalGraphic />);

    expect(html).toContain('src="/api/demo-qr"');
    expect(html).toContain("AI rota simülasyonu");
    expect(html).toContain("Kaleiçi · hazır pilot");
    expect(html).not.toContain("/images/landing/hadrian-route-qr.svg");
    expect(html).not.toContain("/experience/hadrian");
    expect(html).not.toContain("AI rehber");
    expect(html).not.toContain("Kaleiçi · canlı erişim");
  });
});
