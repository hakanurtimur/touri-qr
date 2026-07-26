import type { ExperienceMode } from "./route-experience-query";
import type { KaleiciPlanId } from "./route-content";

export const ROUTE_FEEDBACK_STORAGE_KEY = "touriqr:route-feedback:v1";

export type RouteFeedbackRating = 1 | 2 | 3 | 4 | 5;

export interface RouteFeedbackRecord {
  readonly rating: RouteFeedbackRating;
  readonly comment?: string;
  readonly mode: ExperienceMode;
  readonly plan: KaleiciPlanId;
  readonly submittedAt: string;
}

export interface RouteFeedbackStorage {
  setItem(key: string, value: string): void;
}

export function validateRouteFeedback(record: RouteFeedbackRecord): string | null {
  if (
    !Number.isInteger(record.rating) ||
    record.rating < 1 ||
    record.rating > 5
  ) {
    return "Lütfen 1–5 arasında bir puan seç.";
  }

  if ((record.comment?.length ?? 0) > 280) {
    return "Yorum en fazla 280 karakter olabilir.";
  }

  return null;
}

export function saveRouteFeedback(
  storage: RouteFeedbackStorage,
  record: RouteFeedbackRecord,
): boolean {
  if (validateRouteFeedback(record)) {
    return false;
  }

  try {
    storage.setItem(ROUTE_FEEDBACK_STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}
