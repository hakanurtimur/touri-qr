import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";

describe("LandingPage", () => {
  it("renders the complete Antalya-first journey as semantic static markup", () => {
    const html = renderToStaticMarkup(<LandingPage />);

    expect(html.match(/<h1(?:\s|>)/g)).toHaveLength(1);
    expect(html).toContain("Antalya&#x27;yı okut. Hikâyenin içine gir.");
    expect(html).toContain("İlk canlı deneyim: Kaleiçi");
    expect(html).toContain("Hızlı keşif");
    expect(html).toContain("Tarih ve kültür");
    expect(html).toContain("Fotoğraf ve gün batımı");
    expect(html).toContain('href="/experience/hadrian"');
    expect(html).toContain("Rotayı keşfet");
    expect(html).toContain('href="#ana-icerik"');
    expect(html).toContain("Ana içeriğe geç");
  });
});
