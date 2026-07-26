import {
  getKaleiciRoute,
  type KaleiciPlanId,
} from "../route/route-content";
import {
  serializeRouteExperienceContext,
  type ExperienceBudget,
} from "../route/route-experience-query";
import type {
  GeneratedKaleiciPlan,
  OnboardingAnswers,
} from "./onboarding-types";

const PLAN_PRESENTATION: Record<
  KaleiciPlanId,
  Pick<GeneratedKaleiciPlan, "title" | "reason" | "effort">
> = {
  "quick-discovery": {
    title: "Kaleiçi Hızlı Keşif",
    reason:
      "Zamanına ve yürüyüş konforuna göre, Kaleiçi’nin güçlü duraklarını kısa ve rahat bir akışta birleştirdik.",
    effort: "Hafif yürüyüş",
  },
  "photo-sunset": {
    title: "Işığın Peşinde Kaleiçi",
    reason:
      "Fotoğraf ve Akdeniz manzarası ilgine göre, taş sokaklardan limana uzanan görsel bir rota hazırladık.",
    effort: "Orta yürüyüş",
  },
  "history-culture": {
    title: "Kaleiçi’nin Zaman Katmanları",
    reason:
      "Tarih ve yerel doku ilgine göre, Roma eşiğinden Selçuklu silüetine uzanan bir kültür rotası seçtik.",
    effort: "Orta yürüyüş",
  },
  "kaleici-full": {
    title: "Kaleiçi Tam Deneyim",
    reason:
      "Dengeli tercihlerin için, hazır altı 3B durağın tamamını tek bir şehir hikâyesinde buluşturduk.",
    effort: "Orta yürüyüş",
  },
};

function selectPlanId(answers: OnboardingAnswers): KaleiciPlanId {
  const constrained =
    answers.availableTime === "two-three-hours" ||
    answers.walking === "minimum" ||
    answers.needs.includes("accessibility") ||
    answers.needs.includes("avoid-long-walks");

  if (constrained) {
    return "quick-discovery";
  }

  if (
    answers.interests.includes("photography") ||
    answers.interests.includes("sea-scenery")
  ) {
    return "photo-sunset";
  }

  if (answers.interests.includes("history-architecture")) {
    return "history-culture";
  }

  return "kaleici-full";
}

function publicBudget(budget: OnboardingAnswers["budget"]): ExperienceBudget {
  switch (budget) {
    case "economic":
    case "balanced":
      return budget;
    case "premium":
      return "comfortable";
    case "custom":
      return "balanced";
  }
}

function hasFoodInterest(answers: OnboardingAnswers) {
  return !(
    answers.foodPreferences.includes("no-food") &&
    !answers.interests.includes("local-food")
  );
}

export function generateKaleiciPlan(
  answers: OnboardingAnswers,
): GeneratedKaleiciPlan {
  const id = selectPlanId(answers);
  const route = getKaleiciRoute(id);
  const presentation = PLAN_PRESENTATION[id];
  const query = new URLSearchParams({ plan: id });
  const context = serializeRouteExperienceContext({
    mode: answers.experienceMode,
    foodInterest: hasFoodInterest(answers),
    budget: publicBudget(answers.budget),
    from: "demo-hotel",
    returnToHotel: answers.returnToHotel,
  });
  context.forEach((value, key) => {
    query.append(key, value);
  });

  return {
    id,
    title: presentation.title,
    reason: presentation.reason,
    duration: route.duration,
    effort: presentation.effort,
    stopIds: route.stops.map((stop) => stop.id),
    experienceHref: `/experience/kaleici?${query.toString()}`,
  };
}
