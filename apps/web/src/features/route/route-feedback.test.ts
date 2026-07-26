import { describe, expect, it } from "vitest";
import {
  ROUTE_FEEDBACK_STORAGE_KEY,
  saveRouteFeedback,
  validateRouteFeedback,
  type RouteFeedbackRecord,
} from "./route-feedback";

const validRecord: RouteFeedbackRecord = {
  rating: 5,
  comment: "Kısa ve anlaşılırdı.",
  mode: "simple",
  plan: "photo-sunset",
  submittedAt: "2026-07-26T12:00:00.000Z",
};

describe("route feedback", () => {
  it("requires a rating from 1 to 5", () => {
    expect(
      validateRouteFeedback({ ...validRecord, rating: 0 as 1 }),
    ).toBe("Lütfen 1–5 arasında bir puan seç.");
  });

  it("caps optional comments at 280 characters", () => {
    expect(
      validateRouteFeedback({ ...validRecord, comment: "a".repeat(281) }),
    ).toBe("Yorum en fazla 280 karakter olabilir.");
    expect(
      validateRouteFeedback({ ...validRecord, comment: "a".repeat(280) }),
    ).toBeNull();
  });

  it("stores the latest valid feedback under the versioned demo key", () => {
    const writes: Array<[string, string]> = [];
    const stored = saveRouteFeedback(
      {
        setItem(key, value) {
          writes.push([key, value]);
        },
      },
      validRecord,
    );

    expect(stored).toBe(true);
    expect(writes).toEqual([
      [ROUTE_FEEDBACK_STORAGE_KEY, JSON.stringify(validRecord)],
    ]);
  });

  it("returns a graceful failure when storage throws", () => {
    expect(
      saveRouteFeedback(
        {
          setItem() {
            throw new Error("storage disabled");
          },
        },
        validRecord,
      ),
    ).toBe(false);
  });
});
