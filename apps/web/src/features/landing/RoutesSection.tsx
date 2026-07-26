import {
  LANDING_ROUTES,
  LANDING_SECTION_COPY,
  PILOT_STOPS,
  type PilotStopId,
} from "./landing-content";
import styles from "./landing-content-sections.module.css";

function getStopName(stopId: PilotStopId) {
  const stop = PILOT_STOPS.find(({ id }) => id === stopId);

  if (!stop) {
    throw new Error(`Unknown pilot stop: ${stopId}`);
  }

  return stop.name;
}

export function RoutesSection() {
  return (
    <section
      className={`${styles.chapter} ${styles.routes}`}
      id="rotalar"
      data-content-section="routes"
      data-motion-section="routes"
      aria-labelledby="routes-heading"
    >
      <h2 className={styles.routesTitle} id="routes-heading">
        {LANDING_SECTION_COPY.routesTitle}
      </h2>
      <ol className={styles.routeTrace} role="list">
        {LANDING_ROUTES.map((route) => (
          <li className={styles.routeItem} key={route.id}>
            <article className={styles.routeBand} data-route-id={route.id}>
              <p className={styles.routeDuration}>{route.duration}</p>
              <h3 className={styles.routeName}>{route.name}</h3>
              <p className={styles.routeIntent}>{route.intent}</p>
              <ol className={styles.routeStops} role="list">
                {route.stopIds.map((stopId) => (
                  <li className={styles.routeStop} key={stopId}>
                    {getStopName(stopId)}
                  </li>
                ))}
              </ol>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
