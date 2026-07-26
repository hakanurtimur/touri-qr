"use client";

import { useState, type FormEvent } from "react";
import type { ExperienceMode } from "./route-experience-query";
import type { KaleiciPlanId } from "./route-content";
import {
  saveRouteFeedback,
  validateRouteFeedback,
  type RouteFeedbackRating,
  type RouteFeedbackRecord,
} from "./route-feedback";
import styles from "./route-experience.module.css";

interface RouteFeedbackPanelProps {
  readonly mode: ExperienceMode;
  readonly plan: KaleiciPlanId;
}

const RATINGS: readonly RouteFeedbackRating[] = [1, 2, 3, 4, 5];

export function RouteFeedbackPanel({ mode, plan }: RouteFeedbackPanelProps) {
  const [rating, setRating] = useState<RouteFeedbackRating | null>(null);
  const [comment, setComment] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!rating) {
      return;
    }

    const record: RouteFeedbackRecord = {
      rating,
      comment: comment.trim() || undefined,
      mode,
      plan,
      submittedAt: new Date().toISOString(),
    };

    const validationError = validateRouteFeedback(record);

    if (validationError) {
      setConfirmation(validationError);
      return;
    }

    let stored = false;

    try {
      stored = saveRouteFeedback(window.localStorage, record);
    } catch {
      stored = false;
    }

    setConfirmation(
      stored
        ? "Demo geri bildirimin alındı ve bu cihazda saklandı."
        : "Demo geri bildirimin alındı; bu cihazda saklanamadı.",
    );
  };

  return (
    <section className={styles.feedbackPanel} aria-labelledby="route-feedback-title">
      <div>
        <p>Demo cihazında saklanır</p>
        <h2 id="route-feedback-title">Bu rota nasıldı?</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <div
          className={styles.ratingGroup}
          role="radiogroup"
          aria-label="Rota puanı"
        >
          {RATINGS.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`5 üzerinden ${value} puan`}
              onClick={() => setRating(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <label>
          Kısa yorum <span>(isteğe bağlı)</span>
          <textarea
            maxLength={280}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Deneyimini 280 karakter içinde paylaş."
          />
        </label>
        <div className={styles.feedbackFooter}>
          <span>{comment.length} / 280</span>
          <button type="submit" disabled={!rating}>
            Geri bildirimi kaydet
          </button>
        </div>
      </form>
      <p className={styles.feedbackConfirmation} aria-live="polite">
        {confirmation}
      </p>
    </section>
  );
}
