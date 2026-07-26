import Link from "next/link";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import type { DashboardOpportunity, DashboardSummary } from "./dashboard-analytics";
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
import styles from "./dashboard.module.css";

export interface BusinessDashboardProps {
  readonly hotelName: string;
  readonly periodLabel: string;
  readonly summary: DashboardSummary;
}

const DASHBOARD_NAVIGATION = [
  { href: "#overview", label: "Genel bakış" },
  { href: "#journey", label: "Misafir yolculuğu" },
  { href: "#demand", label: "Antalya talebi" },
  { href: "#network", label: "Deneyim ağı" },
  { href: "#pilot", label: "Hazır pilot" },
  { href: "#decisions", label: "Karar merkezi" },
] as const;

const ROUTE_PREVIEW_HREF =
  "/experience/kaleici?plan=photo-sunset&from=demo-hotel&return=hotel";
const GUEST_DEMO_HREF = "/hotel/demo-hotel/plan?source=dashboard";

const DECISION_DETAILS: Record<
  DashboardOpportunity["id"],
  {
    readonly metric: string;
    readonly href: string;
    readonly linkLabel: string;
  }
> = {
  "experience-gap": {
    metric: "Konsept gösteriminden deneyim seçimine geçiş oranı",
    href: "/hotel/demo-hotel/plan",
    linkLabel: "Misafir tercih akışını aç",
  },
  "local-food": {
    metric: "Öneri gösteriminden rotaya ekleme oranı",
    href: ROUTE_PREVIEW_HREF,
    linkLabel: "Kaleiçi pilotunda gör",
  },
  "hotel-return": {
    metric: "Otele dönüş önerisinin kabul oranı",
    href: ROUTE_PREVIEW_HREF,
    linkLabel: "Otel hizmetini önizle",
  },
};

function DashboardNavigation() {
  return (
    <nav aria-label="Hotel Intelligence bölümleri" className={styles.navigation}>
      {DASHBOARD_NAVIGATION.map((item, index) => (
        <a key={item.href} href={item.href}>
          <span aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

function MetricStrip({ summary }: { readonly summary: DashboardSummary }) {
  const preferencesStage = summary.funnel.find(
    (stage) => stage.id === "preferences",
  );
  const startsStage = summary.funnel.find((stage) => stage.id === "starts");
  const completionsStage = summary.funnel.find(
    (stage) => stage.id === "completions",
  );
  const metrics = [
    {
      label: "QR oturumları",
      value: summary.metrics.scans,
      rate: "Başlangıç",
      note: "Antalya deneyim akışını açan anonim oturum",
    },
    {
      label: "Tercihler tamamlandı",
      value: summary.metrics.preferencesCompleted,
      rate: `%${preferencesStage?.stepConversion ?? 0}`,
      note: `${summary.metrics.preferencesCompleted} / ${summary.metrics.scans} oturum`,
    },
    {
      label: "Hazır pilot başladı",
      value: summary.metrics.pilotStarts,
      rate: `%${startsStage?.stepConversion ?? 0}`,
      note: `${summary.metrics.pilotStarts} / ${summary.metrics.preferencesCompleted} tercih · Kaleiçi`,
    },
    {
      label: "Hazır pilot tamamlandı",
      value: summary.metrics.pilotCompletions,
      rate: `%${completionsStage?.stepConversion ?? 0}`,
      note: `${summary.metrics.pilotCompletions} / ${summary.metrics.pilotStarts} pilot başlangıcı`,
    },
  ] as const;

  return (
    <dl className={styles.metricStrip} aria-label="Temel performans göstergeleri">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>
            <strong>{metric.value}</strong>
            <span>{metric.rate}</span>
          </dd>
          <dd className={styles.metricNote}>{metric.note}</dd>
        </div>
      ))}
    </dl>
  );
}

function ExecutiveAiBrief({
  summary,
}: {
  readonly summary: DashboardSummary;
}) {
  const primaryOpportunity = summary.opportunities[0];
  const topInterest = summary.interests[0];
  const hotelRecommendation = summary.recommendations.find(
    (recommendation) => recommendation.source === "hotel",
  );

  if (!primaryOpportunity) {
    return (
      <section
        id="overview"
        className={styles.aiBrief}
        aria-labelledby="ai-brief-title"
      >
        <header className={styles.aiBriefHeader}>
          <div>
            <span className={styles.aiMark} aria-hidden="true">
              TQ
            </span>
            <div>
              <p>TouriQR AI karar özeti</p>
              <span>Anonim demo davranışından türetilen yönetici brifingi</span>
            </div>
          </div>
          <span className={styles.staticBadge}>Statik AI simülasyonu</span>
        </header>
        <div className={styles.aiEmpty}>
          <span>Yeni sinyal bekleniyor</span>
          <h2 id="ai-brief-title">Henüz güçlü bir karar sinyali oluşmadı.</h2>
          <p>
            Daha fazla anonim oturum oluştuğunda kanıt, önerilen test ve başarı
            ölçütü burada birlikte görünecek.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="overview"
      className={styles.aiBrief}
      aria-labelledby="ai-brief-title"
    >
      <header className={styles.aiBriefHeader}>
        <div>
          <span className={styles.aiMark} aria-hidden="true">
            TQ
          </span>
          <div>
            <p>TouriQR AI karar özeti</p>
            <span>Anonim demo davranışından türetilen yönetici brifingi</span>
          </div>
        </div>
        <span className={styles.staticBadge}>Statik AI simülasyonu</span>
      </header>

      <div className={styles.aiBriefGrid}>
        <article className={styles.primaryDecision}>
          <div className={styles.decisionMeta}>
            <span>Bu haftanın önceliği</span>
            <span>{primaryOpportunity.strength}</span>
          </div>
          <h2 id="ai-brief-title">{primaryOpportunity.title}</h2>
          <p>{primaryOpportunity.evidence}</p>
          <dl className={styles.evidenceGrid}>
            <div>
              <dt>Kanıt</dt>
              <dd>{primaryOpportunity.evidence}</dd>
            </div>
            <div>
              <dt>Önerilen test</dt>
              <dd>{primaryOpportunity.action}</dd>
            </div>
            <div>
              <dt>Başarı ölçütü</dt>
              <dd>{DECISION_DETAILS[primaryOpportunity.id].metric}</dd>
            </div>
          </dl>
          <Link
            className={styles.primaryAction}
            href={DECISION_DETAILS[primaryOpportunity.id].href}
          >
            {DECISION_DETAILS[primaryOpportunity.id].linkLabel}
            <span aria-hidden="true">↗</span>
          </Link>
        </article>

        <aside className={styles.weeklySignals} aria-labelledby="weekly-signals-title">
          <div>
            <span className={styles.liveDot} aria-hidden="true" />
            <p id="weekly-signals-title">Bu hafta bilmeniz gereken 3 şey</p>
          </div>
          <ol>
            <li>
              <span>Yolculuk kaybı</span>
              <strong>
                {summary.journeyInsight.largestAbsoluteDrop} anonim oturum
              </strong>
              <p>
                En büyük mutlak kayıp:{" "}
                {summary.journeyInsight.largestAbsoluteDropLabel?.toLocaleLowerCase(
                  "tr-TR",
                )}
                .
              </p>
            </li>
            <li>
              <span>En güçlü talep</span>
              <strong>
                {topInterest?.label ?? "Henüz sinyal yok"} · %
                {topInterest?.share ?? 0}
              </strong>
              <p>Tercih ekranındaki çoklu seçimlerden türetildi.</p>
            </li>
            <li>
              <span>Otel hizmeti</span>
              {hotelRecommendation && hotelRecommendation.impressions > 0 ? (
                <>
                  <strong>
                    Otele dönüş · %{hotelRecommendation.acceptanceRate}
                  </strong>
                  <p>
                    {hotelRecommendation.accepts} kabul /{" "}
                    {hotelRecommendation.impressions} demo gösterim.
                  </p>
                </>
              ) : (
                <>
                  <strong>Henüz demo gösterimi yok</strong>
                  <p>Otel hizmeti sinyali yeni bir gösterimle başlayacak.</p>
                </>
              )}
            </li>
          </ol>
          <p className={styles.aiDisclosure}>
            Canlı model bağlı değil. Bu alan şeffaf kurallar ve statik demo
            oturumlarıyla çalışır.
          </p>
        </aside>
      </div>
    </section>
  );
}

function DecisionCenter({
  opportunities,
}: {
  readonly opportunities: readonly DashboardOpportunity[];
}) {
  return (
    <section
      id="decisions"
      className={styles.decisionCenter}
      aria-labelledby="decision-center-title"
    >
      <header className={styles.sectionHeader}>
        <div>
          <span className={styles.sectionLabel}>Statik karar katmanı</span>
          <h2 id="decision-center-title">Karar merkezi</h2>
        </div>
        <p>
          TouriQR sinyali bir iddiaya değil, ölçülebilir bir deneye dönüştürür.
          Her kartın kanıtı, testi ve başarı ölçütü açıktır.
        </p>
      </header>

      <div className={styles.decisionList}>
        {opportunities.map((opportunity, index) => {
          const details = DECISION_DETAILS[opportunity.id];

          return (
            <article
              key={opportunity.id}
              className={index === 0 ? styles.featuredDecision : undefined}
            >
              <div className={styles.decisionIndex}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>Statik AI simülasyonu</span>
              </div>
              <div className={styles.decisionCopy}>
                <div>
                  <span>{opportunity.category}</span>
                  <span>{opportunity.strength}</span>
                </div>
                <h3>{opportunity.title}</h3>
                <p>{opportunity.evidence}</p>
              </div>
              <dl className={styles.decisionEvidence}>
                <div>
                  <dt>Kanıt</dt>
                  <dd>{opportunity.evidence}</dd>
                </div>
                <div>
                  <dt>Önerilen test</dt>
                  <dd>{opportunity.action}</dd>
                </div>
                <div>
                  <dt>Başarı ölçütü</dt>
                  <dd>{details.metric}</dd>
                </div>
              </dl>
              <Link href={details.href} className={styles.textAction}>
                {details.linkLabel}
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function BusinessDashboard({
  hotelName,
  periodLabel,
  summary,
}: BusinessDashboardProps) {
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#dashboard-content">
        Ana içeriğe geç
      </a>

      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <Link href="/" aria-label="TouriQR ana sayfa" className={styles.logo}>
            <TouriQRLogo compact surface="dark" />
          </Link>
          <span>Antalya Hotel Intelligence</span>
        </div>

        <div className={styles.hotelIdentity}>
          <span className={styles.hotelMonogram} aria-hidden="true">
            TH
          </span>
          <div>
            <span>Aktif işletme</span>
            <strong>{hotelName}</strong>
            <small>Antalya · Destinasyon görünümü</small>
          </div>
        </div>

        <DashboardNavigation />

        <div className={styles.sidebarFooter}>
          <div>
            <span>Veri modu</span>
            <strong>Demo veri</strong>
          </div>
          <Link href={GUEST_DEMO_HREF}>
            Misafir demosunu aç
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </aside>

      <main id="dashboard-content" className={styles.main}>
        <div className={styles.mobileTopbar}>
          <div>
            <Link href="/" aria-label="TouriQR ana sayfa">
              <TouriQRLogo compact surface="light" />
            </Link>
            <span>Antalya Hotel Intelligence</span>
          </div>
          <span className={styles.demoBadge}>Demo veri</span>
        </div>

        <nav
          className={styles.mobileNavigation}
          aria-label="Mobil Hotel Intelligence bölümleri"
        >
          {DASHBOARD_NAVIGATION.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <header className={styles.pageHeader}>
          <div className={styles.headerCopy}>
            <span className={styles.headerProduct}>
              Antalya Hotel Intelligence
            </span>
            <h1>Günaydın, {hotelName}</h1>
            <p>
              Antalya genelindeki anonim deneyim talebini, hazır Kaleiçi
              pilotunu ve otel için uygulanabilir kararları tek ekranda oku.
            </p>
          </div>
          <div className={styles.headerMeta}>
            <span className={styles.demoBadge}>Demo veri</span>
            <div>
              <strong>Antalya · Destinasyon görünümü</strong>
              <span>{periodLabel} · 19–25 Temmuz 2026</span>
            </div>
            <div>
              <strong>{summary.metrics.scans} anonim oturum</strong>
              <span>İsim, oda ve iletişim bilgisi yok</span>
            </div>
          </div>
        </header>

        {summary.metrics.scans === 0 ? (
          <section className={styles.emptyState} aria-labelledby="empty-title">
            <span>Veri bekleniyor</span>
            <h2 id="empty-title">Bu dönem için henüz veri yok.</h2>
            <p>
              İlk QR oturumundan sonra yolculuk, talep ve deneyim performansı
              burada görünecek.
            </p>
            <Link href="/hotel/demo-hotel/plan">Misafir akışını test et</Link>
          </section>
        ) : (
          <>
            <ExecutiveAiBrief summary={summary} />
            <MetricStrip summary={summary} />

            <section
              id="journey"
              className={styles.analysisSection}
              aria-labelledby="journey-section-title"
            >
              <header className={styles.sectionHeader}>
                <div>
                  <span className={styles.sectionLabel}>
                    Antalya’dan Kaleiçi pilotuna
                  </span>
                  <h2 id="journey-section-title">
                    Antalya’dan hazır pilota geçiş
                  </h2>
                </div>
                <p>
                  İlk iki adım Antalya genelindeki anonim demo akışını, son iki
                  adım yalnızca hazır Kaleiçi pilotunu gösterir.
                </p>
              </header>
              <ConversionFunnel
                stages={summary.funnel}
                insight={summary.journeyInsight}
              />
            </section>

            <section
              id="demand"
              className={styles.analysisSection}
              aria-labelledby="demand-section-title"
            >
              <header className={styles.sectionHeader}>
                <div>
                  <span className={styles.sectionLabel}>
                    Antalya · Anonim talep
                  </span>
                  <h2 id="demand-section-title">
                    Antalya misafiri ne istiyor?
                  </h2>
                </div>
                <p>
                  Tercihler kişisel profillere dönüşmez; otelin hangi deneyim
                  ve hizmet bağlamını test edeceğini gösteren ortak sinyallere
                  dönüşür.
                </p>
              </header>
              <div className={styles.demandGrid}>
                <InterestRanking interests={summary.interests} />
                <PreferenceDistributionGrid
                  distributions={summary.preferenceDistributions}
                  hotelReturnPreference={summary.hotelReturnPreference}
                />
              </div>
            </section>

            <section
              id="network"
              className={styles.analysisSection}
              aria-labelledby="network-section-title"
            >
              <header className={styles.sectionHeader}>
                <div>
                  <span className={styles.sectionLabel}>Kapsama görünümü</span>
                  <h2 id="network-section-title">Antalya deneyim ağı</h2>
                </div>
                <p>
                  Statik tercih eşleşmeleri hazır ve planlanan deneyim
                  kapsamını gösterir. Yalnızca Kaleiçi şu anda ölçülebilir bir
                  pilottur.
                </p>
              </header>
              <div className={styles.networkGrid}>
                <AntalyaExperienceMatchChart
                  matches={summary.experienceMatches}
                />
                <AntalyaExperiencePortfolio
                  items={summary.experiencePortfolio}
                />
              </div>
            </section>

            <section
              id="pilot"
              className={styles.analysisSection}
              aria-labelledby="pilot-section-title"
            >
              <header className={styles.sectionHeader}>
                <div>
                  <span className={styles.sectionLabel}>
                    Tek hazır ve ölçülebilir deneyim
                  </span>
                  <h2 id="pilot-section-title">
                    Hazır pilot performansı · Kaleiçi
                  </h2>
                </div>
                <div className={styles.pilotHeaderMeta}>
                  <p>
                    Rota, durak ve öneri sonuçları yalnızca hazır Kaleiçi pilot
                    oturumlarından türetilir.
                  </p>
                  <Link
                    className={styles.pilotAction}
                    href={ROUTE_PREVIEW_HREF}
                  >
                    Kaleiçi pilotunu aç
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </header>
              {summary.metrics.pilotStarts > 0 ? (
                <div className={styles.performanceGrid}>
                  <PilotRoutePerformanceChart routes={summary.routes} />
                  <PilotStopReachChart landmarks={summary.landmarks} />
                  <PilotRecommendationPerformanceChart
                    recommendations={summary.recommendations}
                  />
                </div>
              ) : (
                <p className={styles.pilotEmpty}>
                  İlk hazır pilot oturumu bekleniyor. Antalya konseptleri için
                  performans değeri üretilmez.
                </p>
              )}
            </section>

            <DecisionCenter opportunities={summary.opportunities} />
          </>
        )}

        <footer className={styles.footer}>
          <div>
            <strong>Anonim ve hesap gerektirmeyen deneyim</strong>
            <p>
              Bu demo görünümü isim, oda numarası, telefon veya e-posta
              içermez. Antalya eşleşmeleri statik tercihlerden, pilot
              performansı yalnızca Kaleiçi demo oturumlarından türetilir.
            </p>
          </div>
          <Link href="/hotel/demo-hotel/plan">
            Misafir akışını test et
            <span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
