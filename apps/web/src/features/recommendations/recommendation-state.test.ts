import { describe, expect, it } from "vitest";
import type { StaticRouteRecommendation } from "./static-recommendations";
import {
  initialRecommendationState,
  recommendationReducer,
} from "./recommendation-state";

const CITY_RECOMMENDATION: StaticRouteRecommendation = {
  id: "kaleici-flavour-break",
  source: "city",
  eyebrow: "TouriQR kişisel önerisi",
  prototypeLabel: "Planına eklenen demo önerisi",
  title: "Kaleiçi’nde kısa bir lezzet molası",
  reason: "Rota ritmine uygun kısa bir şehir molası.",
  duration: "Yaklaşık +35 dk",
  actionLabel: "Rotaya ekle",
};

describe("recommendation state", () => {
  it("accepts a pending recommendation and prevents it from returning", () => {
    const shown = recommendationReducer(initialRecommendationState, {
      type: "SHOW",
      recommendation: CITY_RECOMMENDATION,
    });
    const accepted = recommendationReducer(shown, { type: "ACCEPT" });

    expect(accepted).toEqual({
      pending: null,
      handledIds: ["kaleici-flavour-break"],
      accepted: [CITY_RECOMMENDATION],
    });
  });

  it("skips a recommendation without adding it to the route", () => {
    const shown = recommendationReducer(initialRecommendationState, {
      type: "SHOW",
      recommendation: CITY_RECOMMENDATION,
    });
    const skipped = recommendationReducer(shown, { type: "SKIP" });

    expect(skipped).toEqual({
      pending: null,
      handledIds: ["kaleici-flavour-break"],
      accepted: [],
    });
  });

  it("resets additions when the route restarts", () => {
    const accepted = {
      pending: null,
      handledIds: ["kaleici-flavour-break"] as const,
      accepted: [CITY_RECOMMENDATION],
    };

    expect(recommendationReducer(accepted, { type: "RESET" })).toEqual(
      initialRecommendationState,
    );
  });
});
