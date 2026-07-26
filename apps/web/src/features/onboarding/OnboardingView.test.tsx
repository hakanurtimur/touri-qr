import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  initialOnboardingState,
  type OnboardingState,
} from "./onboarding-machine";
import { INITIAL_ONBOARDING_ANSWERS } from "./onboarding-types";
import { OnboardingView } from "./OnboardingView";
import { generateKaleiciPlan } from "./route-planner";

const noAction = () => undefined;

function renderState(state: OnboardingState) {
  const plan =
    state.phase === "result"
      ? generateKaleiciPlan(state.answers)
      : null;

  return renderToStaticMarkup(
    <OnboardingView
      state={state}
      plan={plan}
      onAction={noAction}
      onGenerate={noAction}
    />,
  );
}

describe("OnboardingView", () => {
  it("opens with a hotel-scoped, account-free welcome", () => {
    const html = renderState(initialOnboardingState);

    expect(html).toContain("Antalya’ya hoş geldin");
    expect(html).toContain("TouriQR Demo Hotel");
    expect(html).toContain("Hesap gerekmez");
    expect(html).toContain("touriqr-logo-horizontal-primary-light.svg");
    expect(html).toContain("Başlayalım");
  });

  it("presents grouped interest controls and a clear minimum", () => {
    const html = renderState({
      ...initialOnboardingState,
      screen: 2,
      answers: {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "partner",
        availableTime: "half-day",
      },
    });

    expect(html).toContain("Nasıl bir Antalya deneyimi");
    expect(html).toContain("En az iki seçenek");
    expect(html).toContain("Tarih ve mimari");
    expect(html).toContain('aria-pressed="false"');
  });

  it("reveals food controls only when local food was selected", () => {
    const personalState: OnboardingState = {
      ...initialOnboardingState,
      screen: 4,
      answers: {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "partner",
        availableTime: "half-day",
        interests: ["photography", "sea-scenery"],
      },
    };

    expect(renderState(personalState)).not.toContain("Yemek tercihin");

    expect(
      renderState({
        ...personalState,
        answers: {
          ...personalState.answers,
          interests: ["local-food", "local-life"],
        },
      }),
    ).toContain("Yemek tercihin");
  });

  it("renders an explanatory result with every selected 3D stop", () => {
    const html = renderState({
      ...initialOnboardingState,
      screen: 5,
      phase: "result",
      answers: {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "partner",
        availableTime: "half-day",
        interests: ["history-architecture", "local-life"],
      },
    });

    expect(html).toContain("Kaleiçi’nin Zaman Katmanları");
    expect(html).toContain("Hadrian Kapısı");
    expect(html).toContain("Yivli Minare");
    expect(html).toContain("İlk durağı aç");
    expect(html).toContain("Rotayı etkileyen tercihler");
    expect(html).toContain("Tarih ve mimari");
    expect(html).toContain("Dengeli bütçe");
    expect(html).toContain("3B sürükleyici");
    expect(html).toContain(
      'href="/experience/kaleici?plan=history-culture&amp;mode=3d&amp;food=yes&amp;budget=balanced&amp;from=demo-hotel&amp;return=hotel"',
    );
  });

  it("shows a non-deceptive route preparation state", () => {
    const html = renderState({
      ...initialOnboardingState,
      screen: 5,
      phase: "generating",
    });

    expect(html).toContain("Rotan hazırlanıyor");
    expect(html).toContain("TouriQR AI rota simülasyonu");
    expect(html).toContain("Tercihlerin eşleştiriliyor");
    expect(html).not.toContain("canlı model");
  });

  it("offers lightweight and 3D presentation cards immediately before generation", () => {
    const html = renderState({
      ...initialOnboardingState,
      screen: 5,
      answers: {
        ...INITIAL_ONBOARDING_ANSWERS,
        companion: "partner",
        availableTime: "half-day",
        interests: ["history-architecture", "local-life"],
      },
    });

    expect(html).toContain("Hafif rota");
    expect(html).toContain("3B sürükleyici");
    expect(html).toContain('aria-pressed="true"');
  });
});
