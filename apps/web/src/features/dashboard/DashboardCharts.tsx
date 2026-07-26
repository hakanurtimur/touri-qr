import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type {
  DashboardSummary,
  ExperienceMatch,
  ExperiencePortfolioItem,
  FunnelStage,
  LandmarkReach,
  RankedDatum,
  RecommendationPerformance,
  RoutePerformance,
} from "./dashboard-analytics";
import { getAntalyaExperience } from "./antalya-experience-catalog";
import type {
  AvailableTime,
  BudgetPreference,
  Companion,
  Interest,
  Pace,
} from "../onboarding/onboarding-types";
import styles from "./dashboard.module.css";

interface ChartHeaderProps {
  readonly titleId: string;
  readonly descriptionId: string;
  readonly title: string;
  readonly description: string;
  readonly signal?: ReactNode;
}

function ChartHeader({
  titleId,
  descriptionId,
  title,
  description,
  signal,
}: ChartHeaderProps) {
  return (
    <figcaption className={styles.chartHeader}>
      <div>
        <h3 id={titleId}>{title}</h3>
        <p id={descriptionId}>{description}</p>
      </div>
      {signal}
    </figcaption>
  );
}

function DataTable({
  summary,
  children,
}: {
  readonly summary: string;
  readonly children: ReactNode;
}) {
  return (
    <details className={styles.dataDisclosure}>
      <summary>{summary}</summary>
      <div className={styles.tableScroller}>{children}</div>
    </details>
  );
}

function experienceStatusLabel(
  status: ExperienceMatch["status"],
): "Hazır pilot" | "Konsept · Planlanıyor" | "Aday deneyim" {
  switch (status) {
    case "ready-pilot":
      return "Hazır pilot";
    case "planned":
      return "Konsept · Planlanıyor";
    case "candidate":
      return "Aday deneyim";
  }
}

export function AntalyaExperienceMatchChart({
  matches,
}: {
  readonly matches: readonly ExperienceMatch[];
}) {
  const titleId = "antalya-experience-match-chart-title";
  const descriptionId = "antalya-experience-match-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.interestPanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Tercihlere göre Antalya deneyim eşleşmesi · Statik demo"
        description="Tamamlanan demo tercihlerinin statik öneri eşleşmesini gösterir; misafirlerin nerede bulunduğunu değil."
        signal={<span className={styles.demoSignal}>Statik demo</span>}
      />

      {matches.length > 0 ? (
        <ol className={styles.rankingChart}>
          {matches.map((match, index) => {
            const experience = getAntalyaExperience(match.id);

            return (
              <li
                key={match.id}
                style={
                  {
                    "--chart-value": `${match.share}%`,
                  } as CSSProperties
                }
              >
                <span className={styles.rankIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <strong>{experience.name}</strong>
                  <span>
                    {match.count} demo eşleşmesi · {experienceStatusLabel(match.status)}
                  </span>
                </div>
                <strong>%{match.share}</strong>
                <span className={styles.chartTrack} aria-hidden="true">
                  <span />
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className={styles.chartNote}>
          Henüz statik demo eşleşmesi yok.
        </p>
      )}

      <p className={styles.chartNote}>
        Bu grafik ziyaret veya GPS verisi değildir.
      </p>

      <DataTable summary="Deneyim eşleşmelerini tablo olarak göster">
        <table>
          <caption>Antalya deneyim eşleşmeleri</caption>
          <thead>
            <tr>
              <th scope="col">Deneyim</th>
              <th scope="col">Bölge</th>
              <th scope="col">Durum</th>
              <th scope="col">Demo eşleşmesi</th>
              <th scope="col">Pay</th>
            </tr>
          </thead>
          <tbody>
            {matches.length > 0 ? (
              matches.map((match) => {
                const experience = getAntalyaExperience(match.id);

                return (
                  <tr key={match.id}>
                    <th scope="row">{experience.name}</th>
                    <td>{match.area}</td>
                    <td>{experienceStatusLabel(match.status)}</td>
                    <td>{match.count}</td>
                    <td>%{match.share}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5}>Henüz statik demo eşleşmesi yok.</td>
              </tr>
            )}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}

function ExperiencePortfolioCard({
  item,
}: {
  readonly item: ExperiencePortfolioItem;
}) {
  const content = (
    <article className={styles.chartPanel}>
      <header className={styles.chartHeader}>
        <div>
          <p>{item.area}</p>
          <h4>{item.name}</h4>
        </div>
        <span className={styles.demoSignal}>
          {experienceStatusLabel(item.status)}
        </span>
      </header>
      <div className={styles.routeMeta}>
        <span>Temalar · {item.themes.join(", ")}</span>
        <span>
          {item.matchCount} demo eşleşmesi · %{item.matchShare}
        </span>
        {item.performance && (
          <span>
            {item.performance.starts} başlangıç · {item.performance.completions} tamamlanma
          </span>
        )}
      </div>
    </article>
  );

  return item.previewHref ? <Link href={item.previewHref}>{content}</Link> : content;
}

export function AntalyaExperiencePortfolio({
  items,
}: {
  readonly items: readonly ExperiencePortfolioItem[];
}) {
  return (
    <section aria-labelledby="antalya-experience-portfolio-title">
      <header className={styles.sectionHeader}>
        <div>
          <span className={styles.sectionEyebrow}>Antalya deneyim ağı</span>
          <h3 id="antalya-experience-portfolio-title">Antalya deneyim portföyü</h3>
          <p>
            Yalnızca Kaleiçi hazır pilottur; diğer deneyimler performans verisi
            olmayan planlanan veya aday konseptlerdir.
          </p>
        </div>
      </header>
      <div className={styles.performanceGrid}>
        {items.map((item) => (
          <ExperiencePortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export function ConversionFunnel({
  stages,
  insight,
}: {
  readonly stages: readonly FunnelStage[];
  readonly insight: DashboardSummary["journeyInsight"];
}) {
  const titleId = "journey-chart-title";
  const descriptionId = "journey-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.funnelPanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Misafir yolculuğu"
        description="QR temasından tamamlanan şehir deneyimine kadar her adımın sayısı ve dönüşümü."
        signal={
          insight.largestAbsoluteDropLabel ? (
            <span className={styles.chartSignal}>
              En büyük kayıp · {insight.largestAbsoluteDrop} oturum
            </span>
          ) : null
        }
      />

      <ol className={styles.funnelChart}>
        {stages.map((stage, index) => (
          <li
            key={stage.id}
            style={
              {
                "--chart-value": `${stage.totalConversion}%`,
              } as CSSProperties
            }
          >
            <div className={styles.funnelStageHeading}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{stage.label}</strong>
            </div>
            <strong className={styles.funnelValue}>{stage.count}</strong>
            <div className={styles.funnelRates}>
              <span>Adım %{stage.stepConversion}</span>
              <span>Toplam %{stage.totalConversion}</span>
            </div>
            <span className={styles.chartTrack} aria-hidden="true">
              <span />
            </span>
            <small>
              {index === 0
                ? "Başlangıç"
                : `Önceki adımdan kayıp · ${stage.dropOff}`}
            </small>
          </li>
        ))}
      </ol>

      {insight.largestRelativeDropLabel && (
        <p className={styles.chartInsight}>
          En yüksek oransal kayıp, {insight.largestRelativeDropLabel.toLocaleLowerCase(
            "tr-TR",
          )} adımında %{insight.largestRelativeDropRate}. Bu veri nedeni değil,
          test edilmesi gereken aşamayı gösterir.
        </p>
      )}

      <DataTable summary="Veriyi tablo olarak göster">
        <table>
          <caption>Dönüşüm hunisi verileri</caption>
          <thead>
            <tr>
              <th scope="col">Adım</th>
              <th scope="col">Oturum</th>
              <th scope="col">Adım dönüşümü</th>
              <th scope="col">Toplam dönüşüm</th>
              <th scope="col">Kayıp</th>
            </tr>
          </thead>
          <tbody>
            {stages.map((stage) => (
              <tr key={stage.id}>
                <th scope="row">{stage.label}</th>
                <td>{stage.count}</td>
                <td>%{stage.stepConversion}</td>
                <td>%{stage.totalConversion}</td>
                <td>{stage.dropOff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}

export function InterestRanking({
  interests,
}: {
  readonly interests: readonly RankedDatum<Interest>[];
}) {
  const titleId = "interest-chart-title";
  const descriptionId = "interest-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.interestPanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Misafir talebi"
        description="Tercihlerini tamamlayan anonim misafirlerin en çok seçtiği deneyim türleri."
        signal={
          interests[0] ? (
            <span className={styles.chartSignal}>
              Lider · %{interests[0].share}
            </span>
          ) : null
        }
      />

      <ol className={styles.rankingChart}>
        {interests.slice(0, 5).map((interest, index) => (
          <li
            key={interest.id}
            style={
              {
                "--chart-value": `${interest.share}%`,
              } as CSSProperties
            }
          >
            <span className={styles.rankIndex}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <strong>{interest.label}</strong>
              <span>{interest.count} seçim</span>
            </div>
            <strong>%{interest.share}</strong>
            <span className={styles.chartTrack} aria-hidden="true">
              <span />
            </span>
          </li>
        ))}
      </ol>

      <p className={styles.chartNote}>
        Çoklu seçim kullanılır. Toplam %100’ü aşabilir.
      </p>

      <DataTable summary="Talep verisini tablo olarak göster">
        <table>
          <caption>İlgi alanı tercihleri</caption>
          <thead>
            <tr>
              <th scope="col">İlgi alanı</th>
              <th scope="col">Seçim</th>
              <th scope="col">Pay</th>
            </tr>
          </thead>
          <tbody>
            {interests.map((interest) => (
              <tr key={interest.id}>
                <th scope="row">{interest.label}</th>
                <td>{interest.count}</td>
                <td>%{interest.share}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}

type PreferenceDistribution =
  | readonly RankedDatum<AvailableTime>[]
  | readonly RankedDatum<Pace>[]
  | readonly RankedDatum<Companion>[]
  | readonly RankedDatum<BudgetPreference>[];

export function PreferenceDistributionGrid({
  distributions,
  hotelReturnPreference,
}: {
  readonly distributions: DashboardSummary["preferenceDistributions"];
  readonly hotelReturnPreference: DashboardSummary["hotelReturnPreference"];
}) {
  const groups: readonly {
    id: string;
    label: string;
    items: PreferenceDistribution;
  }[] = [
    { id: "time", label: "Süre", items: distributions.availableTime },
    { id: "pace", label: "Tempo", items: distributions.pace },
    { id: "companion", label: "Gezi profili", items: distributions.companion },
    { id: "budget", label: "Bütçe", items: distributions.budget },
  ];
  const titleId = "preference-chart-title";
  const descriptionId = "preference-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.preferencePanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Gezi tercihleri"
        description="Rotanın süresini, ritmini ve hizmet bağlamını belirleyen baskın seçimler."
      />

      <div className={styles.preferenceGrid}>
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`preference-${group.id}`}>
            <h4 id={`preference-${group.id}`}>{group.label}</h4>
            <span className={styles.segmentedBar} aria-hidden="true">
              {group.items.map((item) => (
                <span
                  key={item.id}
                  style={{ width: `${item.share}%` }}
                />
              ))}
            </span>
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>
                  <span>{item.label}</span>
                  <strong>%{item.share}</strong>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className={styles.hotelReturnMetric}>
        <div>
          <span>Otel hizmeti sinyali</span>
          <strong>Otele dönüş tercihi</strong>
        </div>
        <strong>%{hotelReturnPreference.share}</strong>
        <span>{hotelReturnPreference.count} anonim tercih</span>
      </div>
    </figure>
  );
}

export function PilotRoutePerformanceChart({
  routes,
}: {
  readonly routes: readonly RoutePerformance[];
}) {
  const titleId = "route-chart-title";
  const descriptionId = "route-chart-description";
  const maxStarts = Math.max(1, ...routes.map((route) => route.starts));

  return (
    <figure
      className={`${styles.chartPanel} ${styles.routePanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Kaleiçi rota varyantları"
        description="Başlangıç hacmi ve tamamlanma oranı birlikte okunur; düşük örneklem kazanan ilan edilmez."
      />

      <ul className={styles.routeLegend} aria-label="Rota grafiği göstergeleri">
        <li>
          <span aria-hidden="true" />
          Başlangıç hacmi
        </li>
        <li>
          <span aria-hidden="true" />
          Tamamlanma oranı
        </li>
      </ul>

      <ol className={styles.routeChart}>
        {routes.map((route) => (
          <li key={route.id}>
            <div className={styles.routeHeading}>
              <div>
                <strong>{route.label}</strong>
                <span>
                  {route.starts} başlangıç · {route.completions} tamamlanma
                </span>
              </div>
              <strong>%{route.completionRate}</strong>
            </div>
            <div className={styles.routeBars} aria-hidden="true">
              <span
                style={
                  {
                    "--chart-value": `${Math.round(
                      (route.starts / maxStarts) * 100,
                    )}%`,
                  } as CSSProperties
                }
              >
                <span />
              </span>
              <span
                style={
                  {
                    "--chart-value": `${route.completionRate}%`,
                  } as CSSProperties
                }
              >
                <span />
              </span>
            </div>
            <div className={styles.routeMeta}>
              <span>Hacim payı %{route.share}</span>
              {route.lowSample && <span>Düşük örneklem · n&lt;10</span>}
            </div>
          </li>
        ))}
      </ol>

      <DataTable summary="Rota verisini tablo olarak göster">
        <table>
          <caption>Rota başlangıç ve tamamlanma verileri</caption>
          <thead>
            <tr>
              <th scope="col">Rota</th>
              <th scope="col">Başlangıç</th>
              <th scope="col">Tamamlanma</th>
              <th scope="col">Oran</th>
              <th scope="col">Örneklem</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr key={route.id}>
                <th scope="row">{route.label}</th>
                <td>{route.starts}</td>
                <td>{route.completions}</td>
                <td>%{route.completionRate}</td>
                <td>{route.lowSample ? "n<10" : "n≥10"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}

export function PilotStopReachChart({
  landmarks,
}: {
  readonly landmarks: readonly LandmarkReach[];
}) {
  const titleId = "landmark-chart-title";
  const descriptionId = "landmark-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.landmarkPanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Kaleiçi durak erişimi"
        description="Her durak, yalnızca o durağı içeren uygun rota başlangıçlarına göre ölçülür."
      />

      <ol className={styles.landmarkChart}>
        {landmarks.map((landmark) => (
          <li
            key={landmark.id}
            style={
              {
                "--chart-value": `${landmark.share}%`,
              } as CSSProperties
            }
          >
            <div>
              <strong>{landmark.label}</strong>
              <span>
                {landmark.count} / {landmark.eligibleStarts} uygun rota
                başlangıcı
              </span>
            </div>
            <strong>%{landmark.share}</strong>
            <span className={styles.chartTrack} aria-hidden="true">
              <span />
            </span>
          </li>
        ))}
      </ol>

      <DataTable summary="Durak verisini tablo olarak göster">
        <table>
          <caption>Uygun rota başlangıcına göre durak erişimi</caption>
          <thead>
            <tr>
              <th scope="col">Durak</th>
              <th scope="col">Erişim</th>
              <th scope="col">Uygun başlangıç</th>
              <th scope="col">Oran</th>
            </tr>
          </thead>
          <tbody>
            {landmarks.map((landmark) => (
              <tr key={landmark.id}>
                <th scope="row">{landmark.label}</th>
                <td>{landmark.count}</td>
                <td>{landmark.eligibleStarts}</td>
                <td>%{landmark.share}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}

export function PilotRecommendationPerformanceChart({
  recommendations,
}: {
  readonly recommendations: readonly RecommendationPerformance[];
}) {
  const titleId = "recommendation-chart-title";
  const descriptionId = "recommendation-chart-description";

  return (
    <figure
      className={`${styles.chartPanel} ${styles.recommendationPanel}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <ChartHeader
        titleId={titleId}
        descriptionId={descriptionId}
        title="Pilot öneri performansı"
        description="Rota içindeki statik şehir ve otel önerilerinin demo gösterim ve seçim sonuçları."
        signal={<span className={styles.demoSignal}>Statik demo</span>}
      />

      <ol className={styles.recommendationChart}>
        {recommendations.map((recommendation) => (
          <li key={recommendation.id}>
            <div className={styles.recommendationHeading}>
              <div>
                <span>
                  {recommendation.source === "city"
                    ? "Şehir deneyimi"
                    : "Otel hizmeti"}
                </span>
                <strong>{recommendation.label}</strong>
              </div>
              <strong>%{recommendation.acceptanceRate}</strong>
            </div>
            <dl>
              <div>
                <dt>Gösterim</dt>
                <dd>{recommendation.impressions}</dd>
              </div>
              <div>
                <dt>Rotaya eklendi</dt>
                <dd>{recommendation.accepts}</dd>
              </div>
              <div>
                <dt>Geçildi</dt>
                <dd>{recommendation.skips}</dd>
              </div>
              <div>
                <dt>Kabul oranı</dt>
                <dd>%{recommendation.acceptanceRate}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <DataTable summary="Öneri verisini tablo olarak göster">
        <table>
          <caption>Statik öneri gösterim ve seçim sonuçları</caption>
          <thead>
            <tr>
              <th scope="col">Öneri</th>
              <th scope="col">Gösterim</th>
              <th scope="col">Eklendi</th>
              <th scope="col">Geçildi</th>
              <th scope="col">Kabul</th>
            </tr>
          </thead>
          <tbody>
            {recommendations.map((recommendation) => (
              <tr key={recommendation.id}>
                <th scope="row">{recommendation.label}</th>
                <td>{recommendation.impressions}</td>
                <td>{recommendation.accepts}</td>
                <td>{recommendation.skips}</td>
                <td>%{recommendation.acceptanceRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </figure>
  );
}
