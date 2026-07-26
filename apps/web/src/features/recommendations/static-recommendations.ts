import {
  getKaleiciRoute,
  type KaleiciPlanId,
  type RouteStopId,
} from "../route/route-content";
import type { ExperienceBudget } from "../route/route-experience-query";

export type StaticRecommendationId =
  | "kaleici-flavour-break"
  | "demo-hotel-return";

export interface StaticRouteRecommendation {
  readonly id: StaticRecommendationId;
  readonly source: "city" | "hotel";
  readonly eyebrow: "TouriQR kişisel önerisi";
  readonly prototypeLabel: "Planına eklenen demo önerisi";
  readonly title: string;
  readonly reason: string;
  readonly duration: string;
  readonly actionLabel: "Rotaya ekle";
}

interface StaticRecommendationContext {
  readonly routeId: KaleiciPlanId;
  readonly stopId: RouteStopId;
  readonly foodInterest: boolean;
  readonly budget: ExperienceBudget;
  readonly returnToHotel: boolean;
  readonly handledIds: readonly StaticRecommendationId[];
}

const CITY_RECOMMENDATION_BY_BUDGET: Record<
  ExperienceBudget,
  StaticRouteRecommendation
> = {
  economic: {
    id: "kaleici-flavour-break",
    source: "city",
    eyebrow: "TouriQR kişisel önerisi",
    prototypeLabel: "Planına eklenen demo önerisi",
    title: "Mahalle fırını ve pazar molası",
    reason:
      "Hesapçı Sokak’tan sonra yakınlardaki yerel bir fırın veya pazar tezgâhında kısa ve ekonomik bir mola planlayabilirsin.",
    duration: "Yaklaşık +20 dk",
    actionLabel: "Rotaya ekle",
  },
  balanced: {
    id: "kaleici-flavour-break",
    source: "city",
    eyebrow: "TouriQR kişisel önerisi",
    prototypeLabel: "Planına eklenen demo önerisi",
    title: "Kaleiçi’nde kısa bir lezzet molası",
    reason:
      "Hesapçı Sokak’tan sonra rotanın ritmini koruyan, yerel tatlara ayrılmış dengeli bir şehir molası planlayabilirsin.",
    duration: "Yaklaşık +35 dk",
    actionLabel: "Rotaya ekle",
  },
  comfortable: {
    id: "kaleici-flavour-break",
    source: "city",
    eyebrow: "TouriQR kişisel önerisi",
    prototypeLabel: "Planına eklenen demo önerisi",
    title: "Kaleiçi terasında dinlenme molası",
    reason:
      "Hesapçı Sokak’tan sonra bir terasta oturarak daha uzun ve konforlu bir dinlenme molası planlayabilirsin.",
    duration: "Yaklaşık +50 dk",
    actionLabel: "Rotaya ekle",
  },
};

const HOTEL_RETURN_RECOMMENDATION: StaticRouteRecommendation = {
  id: "demo-hotel-return",
  source: "hotel",
  eyebrow: "TouriQR kişisel önerisi",
  prototypeLabel: "Planına eklenen demo önerisi",
  title: "Demo Hotel’e dönüş seçeneği",
  reason:
    "Rotanı otelde bitirmeyi seçtin. Eski Marina’dan sonra otele dönüş seçeneğini demo planına ekleyebilirsin.",
  duration: "Rota sonu",
  actionLabel: "Rotaya ekle",
};

export function getStaticRecommendation(
  context: StaticRecommendationContext,
): StaticRouteRecommendation | null {
  const cityRecommendation = CITY_RECOMMENDATION_BY_BUDGET[context.budget];

  if (
    context.foodInterest &&
    context.stopId === "hesapci-street" &&
    !context.handledIds.includes(cityRecommendation.id)
  ) {
    return cityRecommendation;
  }

  const route = getKaleiciRoute(context.routeId);
  const finalStopId = route.stops.at(-1)?.id;

  if (
    context.returnToHotel &&
    context.stopId === finalStopId &&
    !context.handledIds.includes(HOTEL_RETURN_RECOMMENDATION.id)
  ) {
    return HOTEL_RETURN_RECOMMENDATION;
  }

  return null;
}
