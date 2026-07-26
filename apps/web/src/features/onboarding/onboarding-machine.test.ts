import { describe, expect, it } from "vitest";
import { INITIAL_ONBOARDING_ANSWERS } from "./onboarding-types";
import {
  canContinue,
  initialOnboardingState,
  onboardingReducer,
  type OnboardingState,
} from "./onboarding-machine";

describe("onboardingReducer", () => {
  it("defaults new guest routes to the 3D presentation", () => {
    expect(INITIAL_ONBOARDING_ANSWERS.experienceMode).toBe("3d");
  });

  it("keeps the visitor on an incomplete required screen", () => {
    const contextState = {
      ...initialOnboardingState,
      screen: 1 as const,
    };

    const next = onboardingReducer(contextState, { type: "NEXT" });

    expect(next.screen).toBe(1);
    expect(next.validationVisible).toBe(true);
  });

  it("moves forward once companion and time are selected", () => {
    let state: OnboardingState = {
      ...initialOnboardingState,
      screen: 1 as const,
    };

    state = onboardingReducer(state, {
      type: "SET_COMPANION",
      companion: "partner",
    });
    state = onboardingReducer(state, {
      type: "SET_AVAILABLE_TIME",
      availableTime: "half-day",
    });
    state = onboardingReducer(state, { type: "NEXT" });

    expect(state.screen).toBe(2);
    expect(state.answers.companion).toBe("partner");
    expect(state.answers.availableTime).toBe("half-day");
  });

  it("makes no-special-need mutually exclusive", () => {
    let state = onboardingReducer(initialOnboardingState, {
      type: "TOGGLE_NEED",
      need: "accessibility",
    });

    expect(state.answers.needs).toEqual(["accessibility"]);

    state = onboardingReducer(state, {
      type: "TOGGLE_NEED",
      need: "children",
    });
    expect(state.answers.needs).toEqual(["accessibility", "children"]);

    state = onboardingReducer(state, {
      type: "TOGGLE_NEED",
      need: "none",
    });
    expect(state.answers.needs).toEqual(["none"]);
  });

  it("requires at least two interests", () => {
    expect(
      canContinue(2, {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "solo",
        availableTime: "half-day",
        interests: ["photography"],
      }),
    ).toBe(false);

    expect(
      canContinue(2, {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "solo",
        availableTime: "half-day",
        interests: ["photography", "sea-scenery"],
      }),
    ).toBe(true);
  });

  it("preserves answers when navigating backward", () => {
    let state = onboardingReducer(initialOnboardingState, { type: "NEXT" });
    state = onboardingReducer(state, {
      type: "SET_COMPANION",
      companion: "friends",
    });
    state = onboardingReducer(state, {
      type: "SET_AVAILABLE_TIME",
      availableTime: "full-day",
    });
    state = onboardingReducer(state, { type: "NEXT" });
    state = onboardingReducer(state, { type: "BACK" });

    expect(state.screen).toBe(1);
    expect(state.answers.companion).toBe("friends");
    expect(state.answers.availableTime).toBe("full-day");
    expect(state.direction).toBe("backward");
  });

  it("requires a custom location label when hotel start is disabled", () => {
    expect(
      canContinue(5, {
        ...INITIAL_ONBOARDING_ANSWERS,
        startPoint: "custom",
        customStart: "   ",
      }),
    ).toBe(false);
  });

  it("keeps the selected presentation mode before generation", () => {
    const next = onboardingReducer(initialOnboardingState, {
      type: "SET_EXPERIENCE_MODE",
      experienceMode: "simple",
    });

    expect(next.answers.experienceMode).toBe("simple");
  });
});
