import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  getKaleiciRoute,
  KALEICI_FULL_ROUTE,
} from "./route-content";
import type { StaticRouteRecommendation } from "../recommendations/static-recommendations";
import { RouteExperienceView } from "./RouteExperienceView";

const cityRecommendation: StaticRouteRecommendation = {
  id: "kaleici-flavour-break",
  source: "city",
  eyebrow: "TouriQR kişisel önerisi",
  prototypeLabel: "Planına eklenen demo önerisi",
  title: "Kaleiçi’nde kısa bir lezzet molası",
  reason: "Rota ritmine uygun kısa bir şehir molası.",
  duration: "Yaklaşık +35 dk",
  actionLabel: "Rotaya ekle",
};

const actions = {
  onStart: () => undefined,
  onNext: () => undefined,
  onPrevious: () => undefined,
  onSelect: () => undefined,
  onRestart: () => undefined,
  onResetView: () => undefined,
  onToggleGuide: () => undefined,
  onAcceptRecommendation: () => undefined,
  onSkipRecommendation: () => undefined,
};

describe("RouteExperienceView", () => {
  it("renders a complete route introduction and four-stop timeline", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={KALEICI_FULL_ROUTE}
        mode="3d"
        state={{
          phase: "intro",
          activeIndex: 0,
          visitedIndexes: [],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen={false}
        recommendation={null}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Kaleiçi · Altı duraklı örnek deneyim");
    expect(html).toContain("Kaleiçi Tam Rota");
    expect(html).toContain("75 dk");
    expect(html).toContain("Rotayı başlat");
    expect(html.match(/data-route-stop-button="/g)).toHaveLength(6);
    expect(html).toContain('data-scene-slot="true"');
    expect(html).toContain('data-experience-mode="3d"');
    expect(html).toContain("touriqr-logo-horizontal-primary-dark.svg");
  });

  it("shows the active stop story, controls, and disclosed guide sample", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={KALEICI_FULL_ROUTE}
        mode="3d"
        state={{
          phase: "explore",
          activeIndex: 5,
          visitedIndexes: [0, 1, 2, 3, 4, 5],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen
        recommendation={null}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Yivli Minare");
    expect(html).toContain("06 / 06");
    expect(html).toContain("Selçuklu silüetiyle final");
    expect(html).toContain("Örnek rehber yanıtı");
    expect(html).toContain("Minarenin yivlerini nasıl daha iyi görebilirim?");
    expect(html).toContain("Rotayı tamamla");
    expect(html).toContain('aria-current="step"');
    expect(html.match(/data-stop-state="visited"/g)).toHaveLength(5);
    expect(html.match(/data-stop-state="active"/g)).toHaveLength(1);
  });

  it("renders an explicit completion state with restart and landing actions", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={KALEICI_FULL_ROUTE}
        mode="3d"
        state={{
          phase: "complete",
          activeIndex: 5,
          visitedIndexes: [0, 1, 2, 3, 4, 5],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen={false}
        recommendation={null}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Rota tamamlandı");
    expect(html).toContain("6 durak keşfedildi");
    expect(html).toContain("Rotayı yeniden gez");
    expect(html).toContain('href="/"');
    expect(html).toContain("Demo cihazında saklanır");
    expect(html.match(/aria-label="5 üzerinden [1-5] puan"/g)).toHaveLength(5);
  });

  it("renders the personalized route variant selected by onboarding", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={getKaleiciRoute("photo-sunset")}
        mode="simple"
        state={{
          phase: "intro",
          activeIndex: 0,
          visitedIndexes: [],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen={false}
        recommendation={null}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Kişisel rota");
    expect(html).toContain("Kaleiçi Fotoğraf ve Gün Batımı");
    expect(html).toContain("60 dk");
    expect(html.match(/data-route-stop-button="/g)).toHaveLength(4);
    expect(html).toContain("Eski Marina");
    expect(html).toContain('data-experience-mode="simple"');
    expect(html).not.toContain("3B görünümü sıfırla");
    expect(html).not.toContain("Sürükle · Yakınlaş");
  });

  it("shows a contextual recommendation before advancing the route", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={getKaleiciRoute("photo-sunset")}
        mode="3d"
        state={{
          phase: "explore",
          activeIndex: 1,
          visitedIndexes: [0, 1],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen={false}
        recommendation={cityRecommendation}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Kaleiçi’nde kısa bir lezzet molası");
    expect(html).toContain("Rotaya ekle");
    expect(html).toContain("Geç");
    expect(html).toContain("Hesapçı Sokak sonrası");
    expect(html).not.toContain("Yapay zekâ rehberine sor");
  });

  it("lists accepted route additions in the completion state", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={getKaleiciRoute("photo-sunset")}
        mode="3d"
        state={{
          phase: "complete",
          activeIndex: 3,
          visitedIndexes: [0, 1, 2, 3],
          resetVersion: 0,
          remainingStopCount: 0,
        }}
        guideOpen={false}
        recommendation={null}
        acceptedRecommendations={[cityRecommendation]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain("Planına eklenen demo önerileri");
    expect(html).toContain("Kaleiçi’nde kısa bir lezzet molası");
  });

  it("announces how many stops remain after a blocked completion attempt", () => {
    const html = renderToStaticMarkup(
      <RouteExperienceView
        route={KALEICI_FULL_ROUTE}
        mode="simple"
        state={{
          phase: "explore",
          activeIndex: 2,
          visitedIndexes: [0, 1, 5, 2],
          resetVersion: 0,
          remainingStopCount: 3,
        }}
        guideOpen={false}
        recommendation={null}
        acceptedRecommendations={[]}
        scene={<div data-scene-slot />}
        {...actions}
      />,
    );

    expect(html).toContain('aria-live="polite"');
    expect(html).toContain("3 durak");
  });
});
