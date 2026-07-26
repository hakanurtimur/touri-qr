import {
  LANDING_SECTION_COPY,
  PILOT_STOPS,
} from "./landing-content";
import styles from "./landing-content-sections.module.css";

export function KaleiciAtlasSection() {
  return (
    <section
      className={`${styles.chapter} ${styles.atlas}`}
      data-content-section="atlas"
      data-motion-section="atlas"
      aria-labelledby="atlas-heading"
    >
      <h2 className={styles.atlasTitle} id="atlas-heading">
        {LANDING_SECTION_COPY.atlasTitle}
      </h2>
      <p className={styles.atlasLead}>{LANDING_SECTION_COPY.atlasLead}</p>
      <ol className={styles.atlasRoute} role="list">
        {PILOT_STOPS.map((stop) => (
          <li className={styles.atlasCoordinate} key={stop.id}>
            <article className={styles.atlasStop} data-stop-id={stop.id}>
              <h3 className={styles.atlasStopName}>{stop.name}</h3>
              <p className={styles.atlasStopDescription}>{stop.description}</p>
              <p className={styles.atlasStatus}>
                {LANDING_SECTION_COPY.atlasModelStatus}
              </p>
            </article>
          </li>
        ))}
      </ol>
      <a
        className={styles.atlasCta}
        href="/hotel/demo-hotel/plan?source=landing"
      >
        {LANDING_SECTION_COPY.atlasCta}
      </a>
    </section>
  );
}
