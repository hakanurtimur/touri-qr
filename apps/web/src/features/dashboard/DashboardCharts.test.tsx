import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildDashboardSummary } from "./dashboard-analytics";
import {
  AntalyaExperienceMatchChart,
  AntalyaExperiencePortfolio,
  ConversionFunnel,
  InterestRanking,
  PilotRecommendationPerformanceChart,
  PilotRoutePerformanceChart,
  PilotStopReachChart,
  PreferenceDistributionGrid,
} from "./DashboardCharts";
import { DEMO_HOTEL_SESSIONS } from "./dashboard-fixtures";

const summary = buildDashboardSummary(DEMO_HOTEL_SESSIONS);

describe("DashboardCharts", () => {
  it("renders a labeled conversion funnel with visible losses and a table fallback", () => {
    const html = renderToStaticMarkup(
      <ConversionFunnel
        stages={summary.funnel}
        insight={summary.journeyInsight}
      />,
    );

    expect(html).toContain("<figure");
    expect(html).toContain("Misafir yolculuğu");
    expect(html).toContain("QR taraması");
    expect(html).toContain("Önceki adımdan kayıp");
    expect(html).toContain("<table");
    expect(html).toContain('scope="col"');
    expect(html).toContain("<caption>Dönüşüm hunisi verileri</caption>");
  });

  it("explains multi-select demand and renders preference distributions without color-only meaning", () => {
    const html = renderToStaticMarkup(
      <>
        <InterestRanking interests={summary.interests} />
        <PreferenceDistributionGrid
          distributions={summary.preferenceDistributions}
          hotelReturnPreference={summary.hotelReturnPreference}
        />
      </>,
    );

    expect(html).toContain("Misafir talebi");
    expect(html).toContain("Yerel lezzetler");
    expect(html).toContain("Çoklu seçim");
    expect(html).toContain("Toplam %100’ü aşabilir");
    expect(html).toContain("Süre");
    expect(html).toContain("Tempo");
    expect(html).toContain("Gezi profili");
    expect(html).toContain("Bütçe");
    expect(html).toContain("Otele dönüş tercihi");
  });

  it("renders the Antalya experience-match chart as a static preference-match demo", () => {
    const html = renderToStaticMarkup(
      <AntalyaExperienceMatchChart matches={summary.experienceMatches} />,
    );

    expect(html).toContain("Tercihlere göre Antalya deneyim eşleşmesi");
    expect(html).toContain("Statik demo");
    expect(html).toContain("Konyaaltı: Sahil ve Gün Batımı");
    expect(html).toContain(
      '<th scope="row">Konyaaltı: Sahil ve Gün Batımı</th><td>Konyaaltı</td>',
    );
    expect(html).toContain("<table");
    expect(html).toContain("Hazır pilot");
    expect(html).toContain("Konsept · Planlanıyor");
    expect(html).toContain("Aday deneyim");
    expect(html).toContain("Bu grafik ziyaret veya GPS verisi değildir");
  });

  it("keeps only the ready Kaleiçi portfolio article interactive and measurable", () => {
    const html = renderToStaticMarkup(
      <AntalyaExperiencePortfolio items={summary.experiencePortfolio} />,
    );

    expect(html).toContain("Hazır pilot");
    expect(html).toContain("Konsept · Planlanıyor");
    expect(html).toContain("Aday deneyim");
    expect(html.match(/<article/g)).toHaveLength(6);
    expect(html.match(/href=/g)).toHaveLength(1);
    expect(html).toMatch(
      /<a href="[^"]+"><article[^>]*>[\s\S]*Kaleiçi: Taş, Işık ve Liman[\s\S]*<\/article><\/a>/,
    );

    const articles = html.match(/<article[\s\S]*?<\/article>/g) ?? [];
    const readyPilotArticle = articles.find((article) =>
      article.includes("Kaleiçi: Taş, Işık ve Liman"),
    );
    const nonReadyArticles = articles.filter(
      (article) => article !== readyPilotArticle,
    );

    expect(readyPilotArticle).toContain("başlangıç");
    expect(readyPilotArticle).toContain("tamamlanma");
    for (const article of nonReadyArticles) {
      expect(article).not.toContain("başlangıç");
      expect(article).not.toContain("tamamlanma");
    }
  });

  it("shows Kaleiçi-only route volume, completion, and low-sample context", () => {
    const html = renderToStaticMarkup(
      <PilotRoutePerformanceChart routes={summary.routes} />,
    );

    expect(html).toContain("Kaleiçi rota varyantları");
    expect(html).toContain("Hızlı Kaleiçi Keşfi");
    expect(html).toContain("başlangıç");
    expect(html).toContain("tamamlanma");
    expect(html).toContain("Düşük örneklem");
    expect(html).toContain("<table");
  });

  it("uses eligible route starts for stop reach and never claims a 3D-open metric", () => {
    const html = renderToStaticMarkup(
      <PilotStopReachChart landmarks={summary.landmarks} />,
    );

    expect(html).toContain("Kaleiçi durak erişimi");
    expect(html).toContain("uygun rota başlangıcı");
    expect(html).toContain("Kesik Minare");
    expect(html).not.toContain("3B hikâye etkileşimi");
    expect(html).not.toContain("3B açılışı");
  });

  it("renders static city and hotel recommendation outcomes with exact counts", () => {
    const html = renderToStaticMarkup(
      <PilotRecommendationPerformanceChart
        recommendations={summary.recommendations}
      />,
    );

    expect(html).toContain("Pilot öneri performansı");
    expect(html).toContain("Kaleiçi lezzet molası");
    expect(html).toContain("Otele dönüş seçeneği");
    expect(html).toContain("Gösterim");
    expect(html).toContain("Rotaya eklendi");
    expect(html).toContain("Geçildi");
    expect(html).toContain("Kabul oranı");
  });
});
