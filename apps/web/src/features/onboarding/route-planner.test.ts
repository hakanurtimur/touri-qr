import { describe, expect, it } from "vitest";
import {
  INITIAL_ONBOARDING_ANSWERS,
  type OnboardingAnswers,
} from "./onboarding-types";
import { generateKaleiciPlan } from "./route-planner";

const COMPLETE_ANSWERS: OnboardingAnswers = {
  ...INITIAL_ONBOARDING_ANSWERS,
  companion: "partner",
  availableTime: "half-day",
  interests: ["local-life", "hidden-places"],
};

describe("generateKaleiciPlan", () => {
  it("uses the compact route when walking constraints require it", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      walking: "minimum",
    });

    expect(plan.id).toBe("quick-discovery");
    expect(plan.stopIds).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
    ]);
  });

  it("lets accessibility override a thematic route", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      interests: ["photography", "sea-scenery"],
      needs: ["accessibility"],
    });

    expect(plan.id).toBe("quick-discovery");
  });

  it("uses the photo route for unconstrained photography interest", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      interests: ["photography", "sea-scenery"],
    });

    expect(plan.id).toBe("photo-sunset");
    expect(plan.stopIds.at(-1)).toBe("old-marina");
  });

  it("uses the history route for history-focused answers", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      interests: ["history-architecture", "local-life"],
    });

    expect(plan.id).toBe("history-culture");
    expect(plan.stopIds.at(-1)).toBe("yivli-minaret");
  });

  it("falls back to the complete model-backed route", () => {
    const plan = generateKaleiciPlan(COMPLETE_ANSWERS);

    expect(plan.id).toBe("kaleici-full");
    expect(plan.stopIds).toHaveLength(6);
    expect(plan.stopIds[0]).toBe("hadrian-gate");
  });

  it("builds a hotel-scoped, account-free experience URL", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      interests: ["photography", "sea-scenery"],
      experienceMode: "simple",
      budget: "economic",
      returnToHotel: true,
    });

    expect(plan.experienceHref).toContain("plan=photo-sunset");
    expect(plan.experienceHref).toContain("mode=simple");
    expect(plan.experienceHref).toContain("food=yes");
    expect(plan.experienceHref).toContain("budget=economic");
    expect(plan.experienceHref).toContain("from=demo-hotel");
    expect(plan.experienceHref).toContain("return=hotel");
  });

  it("excludes food context only for an explicit no-food choice without local-food interest", () => {
    const plan = generateKaleiciPlan({
      ...COMPLETE_ANSWERS,
      foodPreferences: ["no-food"],
    });

    expect(plan.experienceHref).toContain("food=no");
  });

  it("maps premium and custom budgets to the public route contract", () => {
    expect(
      generateKaleiciPlan({ ...COMPLETE_ANSWERS, budget: "premium" })
        .experienceHref,
    ).toContain("budget=comfortable");
    expect(
      generateKaleiciPlan({
        ...COMPLETE_ANSWERS,
        budget: "custom",
        customBudget: "900",
      }).experienceHref,
    ).toContain("budget=balanced");
  });
});
