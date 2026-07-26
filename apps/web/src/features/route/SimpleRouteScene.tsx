import type { RouteExperienceStop } from "./route-content";
import styles from "./route-experience.module.css";

interface SimpleRouteSceneProps {
  readonly activeIndex: number;
  readonly stop: RouteExperienceStop;
  readonly stopCount: number;
}

export function SimpleRouteScene({
  activeIndex,
  stop,
  stopCount,
}: SimpleRouteSceneProps) {
  const currentStop = activeIndex + 1;
  const progress = (currentStop / Math.max(1, stopCount)) * 100;

  return (
    <section
      className={styles.simpleScene}
      data-experience-mode="simple"
      aria-label={`${stop.name} hafif rota görünümü`}
    >
      <div className={styles.simpleMap} aria-hidden="true">
        <svg viewBox="0 0 720 520" focusable="false">
          <path d="M-40 432C82 372 126 222 254 246s154 152 276 100 134-204 250-222" />
          <path d="M-20 162c98 18 150 102 248 78s176-142 286-96 98 150 226 188" />
          <path d="M84 44c56 92 28 184 102 240s188 14 226 104 4 138 62 190" />
          <circle cx="360" cy="274" r="86" />
          <circle cx="360" cy="274" r="18" />
        </svg>
        <span className={styles.simpleMapPin}>{String(currentStop).padStart(2, "0")}</span>
      </div>
      <div className={styles.simpleSceneContent}>
        <p>Hafif rota · Etkileşimli harita</p>
        <strong>{stop.name}</strong>
        <span>
          {String(currentStop).padStart(2, "0")} /{" "}
          {String(stopCount).padStart(2, "0")}
        </span>
        <div
          className={styles.simpleProgress}
          role="progressbar"
          aria-label={`Rota ilerlemesi: ${currentStop} / ${stopCount}`}
          aria-valuemax={stopCount}
          aria-valuemin={1}
          aria-valuenow={currentStop}
        >
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  );
}
