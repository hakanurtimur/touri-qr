import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { StaticRouteRecommendation } from "./static-recommendations";
import { ContextualRecommendationCard } from "./ContextualRecommendationCard";

const CITY_RECOMMENDATION: StaticRouteRecommendation = {
  id: "kaleici-flavour-break",
  source: "city",
  eyebrow: "TouriQR kişisel önerisi",
  prototypeLabel: "Planına eklenen demo önerisi",
  title: "Kaleiçi’nde kısa bir lezzet molası",
  reason: "Rota ritmine uygun kısa bir şehir molası.",
  duration: "Yaklaşık +35 dk",
  actionLabel: "Rotaya ekle",
};

describe("ContextualRecommendationCard", () => {
  it("renders an honest city recommendation with accept and skip actions", () => {
    const html = renderToStaticMarkup(
      <ContextualRecommendationCard
        recommendation={CITY_RECOMMENDATION}
        onAccept={() => undefined}
        onSkip={() => undefined}
      />,
    );

    expect(html).toContain("TouriQR kişisel önerisi");
    expect(html).toContain("Planına eklenen demo önerisi");
    expect(html).toContain("Şehir deneyimi");
    expect(html).toContain("Kaleiçi’nde kısa bir lezzet molası");
    expect(html).toContain("Yaklaşık +35 dk");
    expect(html).toContain("Rotaya ekle");
    expect(html).toContain("Geç");
    expect(html).not.toContain("AI seçti");
  });
});
