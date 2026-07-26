import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildDashboardSummary } from "./dashboard-analytics";
import { DEMO_HOTEL_SESSIONS } from "./dashboard-fixtures";
import { BusinessDashboard } from "./BusinessDashboard";

function renderDashboard(
  summary = buildDashboardSummary(DEMO_HOTEL_SESSIONS),
): string {
  return renderToStaticMarkup(
    <BusinessDashboard
      hotelName="TouriQR Demo Hotel"
      periodLabel="Son 7 gün"
      summary={summary}
    />,
  );
}

describe("BusinessDashboard", () => {
  it("uses the official dark-surface mark and offers the Kaleiçi guest demo", () => {
    const html = renderDashboard();

    expect(html).toContain(
      'src="/brand/touriqr-logo-horizontal-primary-dark.svg"',
    );
    expect(html).toContain('href="/hotel/demo-hotel/plan?source=dashboard"');
    expect(html).toContain("Misafir demosunu aç");
    expect(html).toContain("Antalya · Destinasyon görünümü");
    expect(html).toContain("Hazır pilot performansı · Kaleiçi");
  });

  it("leads with Antalya-wide intelligence and scopes performance to Kaleiçi", () => {
    const html = renderDashboard();

    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("<nav");
    expect(html).toContain("Günaydın, TouriQR Demo Hotel");
    expect(html).toContain("Antalya Hotel Intelligence");
    expect(html).toContain("Antalya · Destinasyon görünümü");
    expect(html).toContain("Demo veri");
    expect(html).toContain("126 anonim oturum");
    expect(html).toContain(">126<");
    expect(html).toContain(">94<");
    expect(html).toContain(">73<");
    expect(html).toContain(">48<");
    expect(html).toContain("QR taraması");
    expect(html).toContain("Tercihler tamamlandı");
    expect(html).toContain("Hazır pilot başladı");
    expect(html).toContain("Hazır pilot tamamlandı");
    expect(html).toContain("Antalya’dan hazır pilota geçiş");
    expect(html).toContain("Antalya misafiri ne istiyor?");
    expect(html).toContain("Antalya deneyim ağı");
    expect(html).toContain("Hazır pilot performansı · Kaleiçi");
    expect(html).not.toContain("canlı talep");
    expect(html).not.toContain("GPS hareketi");
    expect(html).not.toContain("Antalya rota performansı");
  });

  it("renders the six destination-to-pilot navigation anchors", () => {
    const html = renderDashboard(buildDashboardSummary([]));

    for (const [href, label] of [
      ["#overview", "Genel bakış"],
      ["#journey", "Misafir yolculuğu"],
      ["#demand", "Antalya talebi"],
      ["#network", "Deneyim ağı"],
      ["#pilot", "Hazır pilot"],
      ["#decisions", "Karar merkezi"],
    ] as const) {
      expect(html).toContain(`href="${href}"`);
      expect(html).toContain(label);
    }
  });

  it("turns static Antalya signals into correctly scoped decisions", () => {
    const html = renderDashboard();

    expect(html).toContain("TouriQR AI karar özeti");
    expect(html).toContain("Statik AI simülasyonu");
    expect(html).toContain("Canlı model bağlı değil");
    expect(html).toContain(
      "Konyaaltı sahil deneyimini doğrulama testine aç",
    );
    expect(html).toContain("Misafir tercih akışını aç");
    expect(html).toContain("Kaleiçi pilotunda gör");
    expect(html).toContain("Otel hizmetini önizle");
    expect(html).toContain("Antalya deneyim ağı");
    expect(html).toContain("Kaleiçi pilot optimizasyonu");
    expect(html).toContain("Otel hizmeti");
    expect(html).toContain("Gezi tercihleri");
    expect(html).toContain("Kaleiçi rota varyantları");
    expect(html).toContain("Kaleiçi durak erişimi");
    expect(html).toContain("Pilot öneri performansı");
    expect(html).toContain("Karar merkezi");
    expect(html).toContain("Hızlı Kaleiçi Keşfi");
    expect(html).toContain("Fotoğraf ve Gün Batımı");
    expect(html).toContain("Hadrian Kapısı");
    expect(html).toContain("Eski Liman");
    expect(html).toContain("Kanıt");
    expect(html).toContain("Önerilen test");
    expect(html).toContain("Başarı ölçütü");
    expect(html).not.toContain("Partner geliri");
    expect(html).not.toContain("restoran partner");
    expect(html).not.toContain("rezervasyon");
    expect(html).toContain('href="/hotel/demo-hotel/plan"');
    expect(html).toContain("Kaleiçi pilotunu aç");
    expect(html).toContain(
      'href="/experience/kaleici?plan=photo-sunset&amp;from=demo-hotel&amp;return=hotel"',
    );
  });

  it("renders a clear no-data state instead of empty visualizations", () => {
    const html = renderDashboard(buildDashboardSummary([]));

    expect(html).toContain("Bu dönem için henüz veri yok.");
  });
});
