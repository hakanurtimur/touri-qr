import {
  LANDING_SECTION_COPY,
  OPERATOR_SIGNALS,
} from "./landing-content";
import styles from "./landing-content-sections.module.css";

export function OperatorSignalsSection() {
  return (
    <section
      className={`${styles.chapter} ${styles.operator}`}
      id="isletmeler"
      data-content-section="operator"
      data-motion-section="operator"
      aria-labelledby="operator-heading"
    >
      <h2 className={styles.operatorTitle} id="operator-heading">
        {LANDING_SECTION_COPY.operatorTitle}
      </h2>
      <p className={styles.operatorLead}>{LANDING_SECTION_COPY.operatorLead}</p>
      <ol className={styles.operatorLine} role="list">
        {OPERATOR_SIGNALS.map((signal) => (
          <li className={styles.operatorSignal} key={signal}>
            {signal}
          </li>
        ))}
      </ol>
      <p className={styles.operatorResolution}>
        {LANDING_SECTION_COPY.operatorResolution}
      </p>
      <a
        className={styles.operatorCta}
        href={LANDING_SECTION_COPY.operatorCtaHref}
      >
        {LANDING_SECTION_COPY.operatorCta}
      </a>
    </section>
  );
}
