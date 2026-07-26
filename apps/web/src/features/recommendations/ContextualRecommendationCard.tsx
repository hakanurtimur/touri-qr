import type { StaticRouteRecommendation } from "./static-recommendations";
import styles from "./recommendation-card.module.css";

interface ContextualRecommendationCardProps {
  readonly recommendation: StaticRouteRecommendation;
  readonly onAccept: () => void;
  readonly onSkip: () => void;
}

export function ContextualRecommendationCard({
  recommendation,
  onAccept,
  onSkip,
}: ContextualRecommendationCardProps) {
  const sourceLabel =
    recommendation.source === "city" ? "Şehir deneyimi" : "Otele dönüş";

  return (
    <aside
      className={styles.card}
      aria-labelledby={`recommendation-${recommendation.id}`}
      data-recommendation-source={recommendation.source}
    >
      <div className={styles.meta}>
        <span>{recommendation.eyebrow}</span>
        <span>{recommendation.prototypeLabel}</span>
      </div>
      <p className={styles.source}>{sourceLabel}</p>
      <h2 id={`recommendation-${recommendation.id}`}>
        {recommendation.title}
      </h2>
      <p className={styles.reason}>{recommendation.reason}</p>
      <p className={styles.duration}>{recommendation.duration}</p>
      <div className={styles.actions}>
        <button type="button" onClick={onAccept}>
          {recommendation.actionLabel}
        </button>
        <button type="button" onClick={onSkip}>
          Geç
        </button>
      </div>
    </aside>
  );
}
