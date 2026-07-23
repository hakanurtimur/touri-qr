import Link from "next/link";
import {
  LANDING_COPY,
  LANDING_ROUTES,
  PILOT_STOPS,
  type PilotStopId,
} from "./landing-content";
import HeroExperienceClient from "./HeroExperienceClient";
import styles from "./landing.module.css";

const STOP_BY_ID = new Map(PILOT_STOPS.map((stop) => [stop.id, stop]));

const operatorSignals = [
  {
    title: "Tarama sinyalleri",
    description: "Hangi temas noktalarının bir hikâye başlattığını anlamaya yardım eder.",
  },
  {
    title: "Rota başlangıçları",
    description: "Ziyaretçilerin hangi anlatı akışını seçtiğini görünür kılar.",
  },
  {
    title: "Durak etkileşimi",
    description: "İçeriğin nerede ilgi gördüğünü anonim olaylarla açıklar.",
  },
  {
    title: "Tamamlanma",
    description: "Bir yolculuğun hangi aşamaya kadar sürdüğünü gösterir.",
  },
] as const;

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrow}
      focusable="false"
      viewBox="0 0 20 20"
    >
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function RouteStopNames({ stopIds }: { stopIds: readonly PilotStopId[] }) {
  return (
    <ol className={styles.routeStops} aria-label="Rota durakları">
      {stopIds.map((stopId) => {
        const stop = STOP_BY_ID.get(stopId);

        if (!stop) {
          return null;
        }

        return (
          <li
            key={stopId}
            data-route-stop={stop.id}
            data-stop-status={stop.status}
          >
            <span>{stop.name}</span>
            {stop.status === "expansion" && (
              <span className={styles.routeExpansionLabel}>Genişleyen içerik</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function LandingPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#ana-icerik">
        Ana içeriğe geç
      </a>

      <header
        className={styles.siteHeader}
        data-landing-header
        data-header-state="hero"
      >
        <nav className={styles.nav} aria-label="Ana menü">
          <a className={styles.wordmark} href="#ana-icerik" aria-label="TouriQR ana sayfa">
            TouriQR
          </a>
          <div className={styles.navLinks}>
            <a href="#deneyim">Deneyim</a>
            <a href="#rotalar">Rotalar</a>
            <a href="#nasil-calisir">Nasıl çalışır?</a>
          </div>
          <Link className={styles.navCta} href="/experience/hadrian">
            <span>{LANDING_COPY.primaryCta}</span>
            <ArrowIcon />
          </Link>
        </nav>
      </header>

      <main id="ana-icerik" tabIndex={-1}>
        <section
          className={styles.hero}
          id="deneyim"
          aria-labelledby="hero-title"
          data-hero-stage
          data-motion-section="hero"
        >
          <div className={styles.heroAtmosphere} aria-hidden="true" data-hero-scene-slot>
            <div className={styles.heroHalo} />
            <div className={styles.gateSilhouette}>
              <i />
              <i />
              <i />
            </div>
            <HeroExperienceClient />
            <span className={styles.sceneLabel}>3B sahne alanı · Hadrian Kapısı</span>
          </div>

          <div className={styles.heroCopy} data-hero-copy>
            <p className={styles.geoLabel}>Antalya · Akdeniz</p>
            <h1 id="hero-title">{LANDING_COPY.headline}</h1>
            <p className={styles.heroPromise}>{LANDING_COPY.supportingPromise}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryCta} href="/experience/hadrian">
                <span>{LANDING_COPY.primaryCta}</span>
                <ArrowIcon />
              </Link>
              <a className={styles.secondaryCta} href="#nasil-calisir">
                {LANDING_COPY.secondaryCta}
              </a>
            </div>
          </div>

          <div className={styles.pilotSignal} data-hero-pilot-signal>
            <span aria-hidden="true" />
            <p>{LANDING_COPY.pilotLabel}</p>
          </div>

          <a className={styles.scrollCue} href="#platform">
            <span>Yolculuğa devam et</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section
          className={styles.platform}
          id="platform"
          aria-labelledby="platform-title"
          data-motion-section="platform"
        >
          <div className={styles.sectionIndex} aria-hidden="true">
            01
          </div>
          <div className={styles.platformStatement}>
            <p className={styles.chapterLabel}>Bir bölgeden bütün kente</p>
            <h2 id="platform-title">Kaleiçi başlangıç. Antalya ise anlatının tamamı.</h2>
            <p>{LANDING_COPY.platformStatement}</p>
          </div>
          <div className={styles.antalyaMap} aria-hidden="true" data-platform-map>
            <svg viewBox="0 0 520 350" focusable="false">
              <path
                className={styles.mapOutline}
                d="M31 223c33-21 52-67 90-72 31-3 38 22 68 19 37-3 59-62 94-78 37-17 67 8 97 21 35 15 73 4 104 31 24 21 5 51 0 78-5 24 11 40-6 56-25 24-58-5-86 3-28 8-41 37-70 39-34 3-53-38-86-43-25-3-49 20-74 15-32-7-46-43-77-51-21-5-36 12-58-3"
              />
              <path className={styles.mapRoute} d="M106 245c74-21 120-44 177-104 42-44 91 15 142 0" />
              <circle className={styles.mapNode} cx="106" cy="245" r="7" />
              <circle className={styles.mapEnd} cx="425" cy="141" r="5" />
            </svg>
            <span>Kaleiçi</span>
          </div>
        </section>

        <section
          className={styles.routes}
          id="rotalar"
          aria-labelledby="routes-title"
          data-motion-section="routes"
        >
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.chapterLabel}>Kürasyon, yön tarifinden fazlası</p>
              <h2 id="routes-title">Aynı şehir, üç farklı bakış.</h2>
            </div>
            <p>
              Tek bir rota çizgisi, zamanına ve merakına göre üç ayrı Kaleiçi anlatısına
              ayrılır.
            </p>
          </div>

          <div className={styles.routeField} data-route-path>
            <svg
              className={styles.routeBranch}
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 180 620"
              preserveAspectRatio="none"
            >
              <path data-route-path-master d="M28 0v620" />
              <path data-route-path-branch d="M28 84c0 72 102 30 102 106" />
              <path data-route-path-branch d="M28 260c0 72 102 30 102 106" />
              <path data-route-path-branch d="M28 440c0 72 102 30 102 106" />
            </svg>
            <ol className={styles.routeList}>
              {LANDING_ROUTES.map((route, index) => (
                <li
                  className={styles.routeRow}
                  key={route.id}
                  data-route-row={route.id}
                >
                  <div className={styles.routeNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className={styles.routeTitle}>
                    <h3>{route.name}</h3>
                    <span>{route.duration}</span>
                  </div>
                  <p className={styles.routeIntent}>{route.intent}</p>
                  <RouteStopNames stopIds={route.stopIds} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className={styles.atlas}
          aria-labelledby="atlas-title"
          data-motion-section="atlas"
        >
          <div className={styles.atlasIntro}>
            <p className={styles.chapterLabel}>İlk canlı pilot · Kaleiçi</p>
            <h2 id="atlas-title">Taşların arasındaki yolu takip et.</h2>
            <p>
              Dört durak pilot çekirdeğini kurar. İki genişleme durağı, TouriQR anlatısının
              Kaleiçi boyunca nasıl büyüyeceğini gösterir.
            </p>
          </div>

          <ol className={styles.atlasStops} data-atlas-path>
            {PILOT_STOPS.map((stop, index) => {
              const isExpansion = stop.status === "expansion";

              return (
                <li
                  className={isExpansion ? styles.expansionStop : styles.coreStop}
                  key={stop.id}
                  data-atlas-stop={stop.id}
                  data-stop-status={stop.status}
                >
                  <div className={styles.stopMarker} aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={styles.stopCopy}>
                    <div>
                      <h3>{stop.name}</h3>
                      <span>{isExpansion ? "Genişleyen içerik" : "Pilot çekirdeği"}</span>
                    </div>
                    <p>{stop.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          className={styles.flow}
          id="nasil-calisir"
          aria-labelledby="flow-title"
          data-motion-section="flow"
        >
          <div className={styles.qrSignal} aria-hidden="true" data-qr-signal>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <i>QR</i>
          </div>

          <div className={styles.flowContent}>
            <p className={styles.chapterLabel}>Hesapsız. Uygulamasız. Doğrudan hikâyede.</p>
            <h2 id="flow-title">Okut, keşfet, yoluna devam et.</h2>
            <ol className={styles.flowSteps}>
              {LANDING_COPY.flow.map((step, index) => (
                <li key={step} data-flow-step={index + 1}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step}</h3>
                    <p>
                      {index === 0 &&
                        "Temas noktasındaki QR işaretiyle deneyimi tarayıcıda aç."}
                      {index === 1 &&
                        "Mekânı, 3B anlatıyı ve hikâye katmanlarını kendi ritminde incele."}
                      {index === 2 &&
                        "Bir sonraki durağı seç ve kentin birbirine bağlanan izlerini sür."}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className={styles.operator}
          aria-labelledby="operator-title"
          data-motion-section="operator"
        >
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.chapterLabel}>Mekânın ritmini anonim olarak anla</p>
              <h2 id="operator-title">Ziyaretçiye görünmez, işletmeciye anlamlı.</h2>
            </div>
            <p>{LANDING_COPY.operatorCapability}</p>
          </div>

          <dl className={styles.signalList}>
            {operatorSignals.map((signal) => (
              <div key={signal.title}>
                <dt>{signal.title}</dt>
                <dd>{signal.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className={styles.closing}
          aria-labelledby="closing-title"
          data-motion-section="closing"
        >
          <div className={styles.closingLine} aria-hidden="true" data-route-path-end>
            <span />
          </div>
          <p className={styles.geoLabel}>Antalya · İlk durak Kaleiçi</p>
          <h2 id="closing-title">{LANDING_COPY.closing}</h2>
          <Link className={styles.primaryCta} href="/experience/hadrian">
            <span>{LANDING_COPY.primaryCta}</span>
            <ArrowIcon />
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href="#ana-icerik">
          TouriQR
        </a>
        <p>Antalya&apos;nın kültürel rotaları için tarayıcı tabanlı deneyim platformu.</p>
        <a href="mailto:hello@touriqr.com">hello@touriqr.com</a>
      </footer>
    </div>
  );
}
