import Link from "next/link";
import type { ReactNode } from "react";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import { ContextualRecommendationCard } from "../recommendations/ContextualRecommendationCard";
import type { StaticRouteRecommendation } from "../recommendations/static-recommendations";
import type {
  ExperienceMode,
} from "./route-experience-query";
import { RouteFeedbackPanel } from "./RouteFeedbackPanel";
import type {
  RouteExperienceContent,
  RouteExperienceStop,
} from "./route-content";
import type { RouteExperienceState } from "./route-machine";
import styles from "./route-experience.module.css";

interface RouteExperienceViewProps {
  route: RouteExperienceContent;
  mode: ExperienceMode;
  state: RouteExperienceState;
  guideOpen: boolean;
  recommendation: StaticRouteRecommendation | null;
  acceptedRecommendations: readonly StaticRouteRecommendation[];
  scene: ReactNode;
  onStart: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onSelect: (index: number) => void;
  onRestart: () => void;
  onResetView: () => void;
  onToggleGuide: () => void;
  onAcceptRecommendation: () => void;
  onSkipRecommendation: () => void;
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? styles.arrowLeft : undefined}
      focusable="false"
      viewBox="0 0 20 20"
    >
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function RouteTimeline({
  route,
  state,
  onSelect,
  disabled,
}: {
  route: RouteExperienceContent;
  state: RouteExperienceState;
  onSelect: (index: number) => void;
  disabled: boolean;
}) {
  const progress =
    state.phase === "complete"
      ? 100
      : (state.activeIndex / Math.max(1, route.stops.length - 1)) * 100;

  return (
    <nav className={styles.timeline} aria-label={`${route.name} durakları`}>
      <div className={styles.timelineHeader}>
        <span>Rota çizgisi</span>
        <span>{route.duration}</span>
      </div>
      <div className={styles.timelineTrack} aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <ol
        style={{
          gridTemplateColumns: `repeat(${route.stops.length}, minmax(0, 1fr))`,
        }}
      >
        {route.stops.map((stop, index) => {
          const active = state.phase !== "intro" && state.activeIndex === index;
          const visited = state.visitedIndexes.includes(index);
          const stopState = active ? "active" : visited ? "visited" : "upcoming";

          return (
            <li key={stop.id}>
              <button
                type="button"
                disabled={disabled}
                aria-current={active ? "step" : undefined}
                data-route-stop-button={stop.id}
                data-stop-state={stopState}
                onClick={() => onSelect(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{stop.name}</strong>
                <i aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function StoryPanel({
  stop,
  index,
  stopCount,
  guideOpen,
  recommendation,
  mode,
  remainingStopCount,
  onNext,
  onPrevious,
  onResetView,
  onToggleGuide,
  onAcceptRecommendation,
  onSkipRecommendation,
}: {
  stop: RouteExperienceStop;
  index: number;
  stopCount: number;
  guideOpen: boolean;
  recommendation: StaticRouteRecommendation | null;
  mode: ExperienceMode;
  remainingStopCount: number;
  onNext: () => void;
  onPrevious: () => void;
  onResetView: () => void;
  onToggleGuide: () => void;
  onAcceptRecommendation: () => void;
  onSkipRecommendation: () => void;
}) {
  const finalStop = index === stopCount - 1;

  if (recommendation) {
    return (
      <article
        className={`${styles.storyPanel} ${styles.recommendationPanel}`}
        aria-labelledby={`recommendation-${recommendation.id}`}
      >
        <div className={styles.recommendationContext}>
          <p>
            {String(index + 1).padStart(2, "0")} · {stop.name} sonrası
          </p>
          <span>Rotanı kişiselleştir</span>
        </div>
        <ContextualRecommendationCard
          recommendation={recommendation}
          onAccept={onAcceptRecommendation}
          onSkip={onSkipRecommendation}
        />
      </article>
    );
  }

  return (
    <article className={styles.storyPanel} aria-labelledby="route-stop-title">
      <div className={styles.storyMeta}>
        <p>{stop.chapter}</p>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(stopCount).padStart(2, "0")}
        </span>
      </div>
      <p className={styles.location}>{stop.name}</p>
      <h1 id="route-stop-title">{stop.title}</h1>
      <div className={styles.storyBody}>
        {stop.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <button
        type="button"
        className={styles.guideTrigger}
        aria-expanded={guideOpen}
        onClick={onToggleGuide}
      >
        <span>Yapay zekâ rehberine sor</span>
        <i aria-hidden="true">{guideOpen ? "−" : "+"}</i>
      </button>

      {guideOpen && (
        <aside className={styles.guideAnswer} aria-live="polite">
          <span>{stop.guide.disclosure}</span>
          <strong>{stop.guide.question}</strong>
          <p>{stop.guide.answer}</p>
        </aside>
      )}

      <div className={styles.storyActions}>
        <button
          type="button"
          className={styles.previousAction}
          disabled={index === 0}
          onClick={onPrevious}
        >
          <Arrow direction="left" />
          Önceki
        </button>
        <button type="button" className={styles.nextAction} onClick={onNext}>
          {finalStop ? "Rotayı tamamla" : "Sonraki durak"}
          <Arrow direction="right" />
        </button>
      </div>

      {remainingStopCount > 0 && (
        <p className={styles.completionNotice} role="status" aria-live="polite">
          Rotayı tamamlamak için {remainingStopCount} durak daha keşfetmelisin.
          İlk eksik durağa yönlendirildin.
        </p>
      )}

      {mode === "3d" && (
        <button type="button" className={styles.resetAction} onClick={onResetView}>
          3B görünümü sıfırla
        </button>
      )}
    </article>
  );
}

export function RouteExperienceView({
  route,
  mode,
  state,
  guideOpen,
  recommendation,
  acceptedRecommendations,
  scene,
  onStart,
  onNext,
  onPrevious,
  onSelect,
  onRestart,
  onResetView,
  onToggleGuide,
  onAcceptRecommendation,
  onSkipRecommendation,
}: RouteExperienceViewProps) {
  const activeStop = route.stops[state.activeIndex] ?? route.stops[0];

  return (
    <main
      className={styles.shell}
      data-route-experience={route.id}
      data-route-phase={state.phase}
      data-experience-mode={mode}
    >
      <div className={styles.scene}>
        {scene}
        {mode === "3d" && (
          <div className={styles.sceneSignal} aria-hidden="true">
            <span />
            <span />
          </div>
        )}
      </div>

      <header className={styles.header}>
        <Link className={styles.backLink} href="/" aria-label="TouriQR landing sayfasına dön">
          <Arrow direction="left" />
          <TouriQRLogo compact surface="dark" className={styles.headerLogo} />
        </Link>
        <div className={styles.routeIdentity}>
          <span>Kişisel rota</span>
          <strong>{route.name}</strong>
        </div>
        {mode === "3d" && (
          <div className={styles.sceneHint}>
            <span aria-hidden="true">↔</span>
            Sürükle · Yakınlaş
          </div>
        )}
      </header>

      {state.phase === "intro" && (
        <section className={styles.intro} aria-labelledby="route-intro-title">
          <p>{route.eyebrow}</p>
          <h1 id="route-intro-title">{route.name}</h1>
          <div className={styles.introMeta}>
            <span>{route.duration}</span>
            <span>{route.stops.length} durak</span>
            <span>Hesap gerektirmez</span>
          </div>
          <p className={styles.introCopy}>{route.intro}</p>
          <button type="button" className={styles.startAction} onClick={onStart}>
            Rotayı başlat
            <Arrow direction="right" />
          </button>
        </section>
      )}

      {state.phase === "explore" && (
        <StoryPanel
          stop={activeStop}
          index={state.activeIndex}
          stopCount={route.stops.length}
          guideOpen={guideOpen}
          recommendation={recommendation}
          mode={mode}
          remainingStopCount={state.remainingStopCount}
          onNext={onNext}
          onPrevious={onPrevious}
          onResetView={onResetView}
          onToggleGuide={onToggleGuide}
          onAcceptRecommendation={onAcceptRecommendation}
          onSkipRecommendation={onSkipRecommendation}
        />
      )}

      {state.phase === "complete" && (
        <section className={styles.completion} aria-labelledby="route-complete-title">
          <p>Kaleiçi · {route.name}</p>
          <span className={styles.completionMark} aria-hidden="true">
            ✓
          </span>
          <h1 id="route-complete-title">Rota tamamlandı</h1>
          <p>
            {state.visitedIndexes.length}
            {" "}durak keşfedildi. Hadrian Kapısı&apos;ndan
            başlayan yolculuk {activeStop.name} durağında tamamlandı.
          </p>
          {acceptedRecommendations.length > 0 && (
            <section className={styles.completionAdditions}>
              <span>Planına eklenen demo önerileri</span>
              <ul>
                {acceptedRecommendations.map((item) => (
                  <li key={item.id}>
                    <strong>{item.title}</strong>
                    <span>{item.duration}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <RouteFeedbackPanel mode={mode} plan={route.id} />
          <div>
            <button type="button" className={styles.startAction} onClick={onRestart}>
              Rotayı yeniden gez
              <Arrow direction="right" />
            </button>
            <Link className={styles.landingAction} href="/">
              Landing&apos;e dön
            </Link>
          </div>
        </section>
      )}

      <RouteTimeline
        route={route}
        state={state}
        onSelect={onSelect}
        disabled={Boolean(recommendation)}
      />
    </main>
  );
}
