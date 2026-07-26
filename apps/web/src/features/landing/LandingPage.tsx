import Link from "next/link";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import { AntalyaShowcaseSection } from "./AntalyaShowcaseSection";
import { ClosingSection } from "./ClosingSection";
import { ExchangeSection } from "./ExchangeSection";
import { HeroSection } from "./HeroSection";
import { KaleiciAtlasSection } from "./KaleiciAtlasSection";
import LandingContentMotionClient from "./LandingContentMotionClient";
import { OperatorSignalsSection } from "./OperatorSignalsSection";
import { RoutesSection } from "./RoutesSection";
import styles from "./landing-shell.module.css";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

export function LandingPage() {
  return (
    <div className={styles.page} data-landing-root>
      <a className={styles.skipLink} href="#ana-icerik">
        Ana içeriğe geç
      </a>

      <header className={styles.siteHeader}>
        <nav className={styles.nav} aria-label="Ana menü">
          <Link
            className={styles.wordmark}
            href="#ana-icerik"
            aria-label="TouriQR ana sayfa"
          >
            <TouriQRLogo compact surface="dark" />
          </Link>

          <div className={styles.navLinks}>
            <Link href="#deneyim">Deneyim</Link>
            <Link href="#rotalar">Rotalar</Link>
            <Link href="#isletmeler">İşletmeler için</Link>
          </div>

          <details className={styles.mobileNavigation}>
            <summary>Menü</summary>
            <div className={styles.mobileNavigationPanel}>
              <Link href="#deneyim">Deneyim</Link>
              <Link href="#rotalar">Rotalar</Link>
              <Link href="#isletmeler">İşletmeler için</Link>
            </div>
          </details>

          <div className={styles.navActions}>
            <span className={styles.language} aria-label="Sayfa dili Türkçe">
              TR
            </span>
            <Link className={styles.navCta} href="/dashboard/demo-hotel">
              <span>Demo Admin Dashboardu</span>
              <ArrowIcon />
            </Link>
          </div>
        </nav>
      </header>

      <LandingContentMotionClient />

      <main id="ana-icerik" tabIndex={-1}>
        <HeroSection />
        <AntalyaShowcaseSection />
        <ExchangeSection />
        <RoutesSection />
        <KaleiciAtlasSection />
        <OperatorSignalsSection />
        <ClosingSection />
      </main>
    </div>
  );
}
