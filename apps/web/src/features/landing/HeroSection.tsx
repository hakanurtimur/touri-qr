import Link from "next/link";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import HeroMotionClient from "./HeroMotionClient";
import styles from "./hero.module.css";

const LANDSCAPE_SIZES = "100vw";
const PORTRAIT_SIZES = "(max-width: 899px) 100vw";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      className={styles.hero}
      id="deneyim"
      aria-labelledby="hero-title"
      data-city-showcase-hero
    >
      <div className={styles.stage}>
        <figure className={styles.media}>
          <span className={styles.photoFallback}>Kaleiçi · Antalya</span>
          <picture>
            <source
              media="(max-width: 899px)"
              type="image/avif"
              srcSet={[
                "/images/landing/kaleici-city-showcase-portrait-720.avif 720w",
                "/images/landing/kaleici-city-showcase-portrait-1080.avif 1080w",
              ].join(", ")}
              sizes={PORTRAIT_SIZES}
            />
            <source
              media="(max-width: 899px)"
              type="image/webp"
              srcSet={[
                "/images/landing/kaleici-city-showcase-portrait-720.webp 720w",
                "/images/landing/kaleici-city-showcase-portrait-1080.webp 1080w",
              ].join(", ")}
              sizes={PORTRAIT_SIZES}
            />
            <source
              type="image/avif"
              srcSet={[
                "/images/landing/kaleici-city-showcase-768.avif 768w",
                "/images/landing/kaleici-city-showcase-1280.avif 1280w",
                "/images/landing/kaleici-city-showcase-1920.avif 1920w",
              ].join(", ")}
              sizes={LANDSCAPE_SIZES}
            />
            <source
              type="image/webp"
              srcSet={[
                "/images/landing/kaleici-city-showcase-768.webp 768w",
                "/images/landing/kaleici-city-showcase-1280.webp 1280w",
                "/images/landing/kaleici-city-showcase-1920.webp 1920w",
              ].join(", ")}
              sizes={LANDSCAPE_SIZES}
            />
            {/* Local AVIF/WebP candidates keep the LCP image deterministic. */}
            <img
              className={styles.photo}
              data-hero-photo
              src="/images/landing/kaleici-city-showcase-1280.webp"
              srcSet={[
                "/images/landing/kaleici-city-showcase-768.webp 768w",
                "/images/landing/kaleici-city-showcase-1280.webp 1280w",
                "/images/landing/kaleici-city-showcase-1920.webp 1920w",
              ].join(", ")}
              sizes={LANDSCAPE_SIZES}
              width="1920"
              height="1080"
              alt="Kaleiçi’nin tarihi çatıları ve eski marina boyunca uzanan Antalya kıyısı."
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
          </picture>
          <figcaption className={styles.photoCredit}>
            Fotoğraf:{" "}
            <a
              href="https://www.pexels.com/photo/scenic-view-of-kaleici-harbor-in-antalya-turkiye-35389856/"
              rel="external"
            >
              Elaine Krige
            </a>{" "}
            ·{" "}
            <a href="https://www.pexels.com/" rel="external">
              Pexels
            </a>
          </figcaption>
        </figure>

        <div className={styles.inkWash} aria-hidden="true" />

        <div className={styles.placeMeta} data-hero-enter>
          <TouriQRLogo
            className={styles.heroLogo}
            compact
            surface="dark"
          />
          <span>36°53′ N · 30°42′ E</span>
          <strong>Kaleiçi / Antalya</strong>
        </div>

        <div className={styles.titleGroup} data-hero-enter>
          <p className={styles.titleEyebrow}>TouriQR Hotel Intelligence</p>
          <h1 id="hero-title" data-city-title>
            Misafir deneyimini Antalya’nın tamamına bağlayın.
          </h1>
          <p className={styles.titleLead}>
            Tek QR ile hesap gerektirmeyen bir misafir akışı açın; Antalya
            genelindeki statik tercih eşleşmelerini ve hazır Kaleiçi pilotunun
            anonim sinyallerini tek yerde değerlendirin.
          </p>
        </div>

        <Link
          className={styles.discoverCta}
          href="/dashboard/demo-hotel"
          data-hero-enter
        >
          <span className={styles.ctaMeta}>İşletme demosu</span>
          <strong>Demo Admin Dashboardu</strong>
          <ArrowIcon />
        </Link>

        <aside
          className={styles.valueDock}
          aria-label="TouriQR değer değişimi"
          data-value-rail
          data-hero-enter
        >
          <article className={styles.visitorValue}>
            <span className={styles.valueLabel}>Misafir</span>
            <h2>Hesapsız ve uygulamasız keşif.</h2>
            <p>Tercihlere göre açılan sade bir Kaleiçi deneyimi.</p>
          </article>

          <div className={styles.exchangeSignal}>
            <span className={styles.signalLine} aria-hidden="true" />
            <div className={styles.qrLinkGroup}>
              <Link
                className={styles.qrWindow}
                href="/hotel/demo-hotel/plan?source=landing"
                aria-label="Misafir deneyimini başlat"
              >
              {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/api/demo-qr"
                  alt="Kaleiçi misafir deneyimini açan demo QR kodu."
                />
              </Link>
              <Link
                className={styles.qrFallback}
                href="/hotel/demo-hotel/plan?source=landing"
              >
                Misafir deneyimini başlat
              </Link>
            </div>
            <span className={styles.signalLine} aria-hidden="true" />
          </div>

          <article className={styles.businessValue}>
            <span className={styles.valueLabel}>İşletme</span>
            <h2>Anonim karar bağlamı.</h2>
            <p>Hazır Kaleiçi pilotunun demo sinyallerini tek yerde inceleyin.</p>
            <p className={styles.disclosure}>
              Demo veri · Kaleiçi hazır pilot
            </p>
          </article>
        </aside>

        <div className={styles.sequence} aria-hidden="true">
          <span>01</span>
          <i />
          <span>04</span>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">
          <span>Şehri keşfetmek için kaydır</span>
          <i />
        </div>
      </div>

      <HeroMotionClient />
    </section>
  );
}
