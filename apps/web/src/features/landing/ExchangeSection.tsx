import { LANDING_EXCHANGE, LANDING_FLOW } from "./landing-content";
import styles from "./landing-content-sections.module.css";

export function ExchangeSection() {
  return (
    <section
      className={`${styles.chapter} ${styles.exchange}`}
      id="nasil-calisir"
      data-content-section="exchange"
      data-motion-section="exchange"
      aria-labelledby="exchange-heading"
    >
      <header className={styles.exchangeHeader}>
        <h2 className={styles.exchangeTitle} id="exchange-heading">
          {LANDING_EXCHANGE.title}
        </h2>
        <p className={styles.exchangeLead}>{LANDING_EXCHANGE.introduction}</p>
      </header>

      <figure className={styles.exchangeQr}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.exchangeQrImage}
          src="/api/demo-qr"
          alt="Kaleiçi misafir deneyimini açan demo QR kodu."
          width={160}
          height={160}
        />
        <figcaption>
          <a href="/hotel/demo-hotel/plan?source=landing">
            Misafir deneyimini başlat
          </a>
        </figcaption>
      </figure>

      <ol className={styles.exchangeFlow} role="list">
        {LANDING_FLOW.map((step) => (
          <li className={styles.exchangeStep} key={step.label}>
            <h3>{step.label}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>

      <div
        className={`${styles.exchangeOutcome} ${styles.exchangeVisitor}`}
      >
        <h3>{LANDING_EXCHANGE.visitor.title}</h3>
        <p>{LANDING_EXCHANGE.visitor.description}</p>
      </div>

      <svg
        className={styles.exchangeSignal}
        aria-hidden="true"
        viewBox="0 0 100 1"
        preserveAspectRatio="none"
      >
        <line
          className={styles.exchangeSignalLine}
          x1="0"
          y1="0.5"
          x2="100"
          y2="0.5"
        />
      </svg>

      <div className={`${styles.exchangeOutcome} ${styles.exchangeVenue}`}>
        <h3>{LANDING_EXCHANGE.business.title}</h3>
        <p>{LANDING_EXCHANGE.business.description}</p>
      </div>
    </section>
  );
}
