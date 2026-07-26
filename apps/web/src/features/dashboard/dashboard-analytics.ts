import type {
  AvailableTime,
  BudgetPreference,
  Companion,
  Interest,
  Pace,
} from "../onboarding/onboarding-types";
import type { StaticRecommendationId } from "../recommendations/static-recommendations";
import {
  getKaleiciRoute,
  type KaleiciPlanId,
  type RouteStopId,
} from "../route/route-content";
import {
  ANTALYA_EXPERIENCES,
  type AntalyaExperienceId,
  type AntalyaExperienceStatus,
} from "./antalya-experience-catalog";
import type {
  AnonymousGuestSession,
  DashboardPreferences,
} from "./dashboard-types";

export interface RankedDatum<TId extends string> {
  readonly id: TId;
  readonly label: string;
  readonly count: number;
  readonly share: number;
}

export interface FunnelStage {
  readonly id: "scans" | "preferences" | "starts" | "completions";
  readonly label: string;
  readonly count: number;
  readonly stepConversion: number;
  readonly totalConversion: number;
  readonly dropOff: number;
}

export interface RoutePerformance {
  readonly id: KaleiciPlanId;
  readonly label: string;
  readonly starts: number;
  readonly completions: number;
  readonly completionRate: number;
  readonly share: number;
  readonly lowSample: boolean;
}

export interface LandmarkReach extends RankedDatum<RouteStopId> {
  readonly eligibleStarts: number;
}

export interface RecommendationPerformance {
  readonly id: StaticRecommendationId;
  readonly label: string;
  readonly source: "city" | "hotel";
  readonly impressions: number;
  readonly accepts: number;
  readonly skips: number;
  readonly acceptanceRate: number;
}

export interface ExperienceMatch extends RankedDatum<AntalyaExperienceId> {
  readonly area: string;
  readonly status: AntalyaExperienceStatus;
}

export interface ExperiencePortfolioItem {
  readonly id: AntalyaExperienceId;
  readonly name: string;
  readonly area: string;
  readonly status: AntalyaExperienceStatus;
  readonly themes: readonly string[];
  readonly previewHref: string | null;
  readonly matchCount: number;
  readonly matchShare: number;
  readonly performance: null | {
    readonly starts: number;
    readonly completions: number;
  };
}

export interface DashboardOpportunity {
  readonly id: "experience-gap" | "local-food" | "hotel-return";
  readonly category: string;
  readonly strength: "Yüksek sinyal" | "Gelişen sinyal";
  readonly title: string;
  readonly evidence: string;
  readonly action: string;
}

export interface DashboardSummary {
  readonly metrics: {
    readonly scans: number;
    readonly preferencesCompleted: number;
    readonly pilotStarts: number;
    readonly pilotCompletions: number;
  };
  readonly funnel: readonly FunnelStage[];
  readonly interests: readonly RankedDatum<Interest>[];
  readonly preferenceHighlights: {
    readonly availableTime: RankedDatum<AvailableTime> | null;
    readonly pace: RankedDatum<Pace> | null;
    readonly companion: RankedDatum<Companion> | null;
    readonly budget: RankedDatum<BudgetPreference> | null;
  };
  readonly preferenceDistributions: {
    readonly availableTime: readonly RankedDatum<AvailableTime>[];
    readonly pace: readonly RankedDatum<Pace>[];
    readonly companion: readonly RankedDatum<Companion>[];
    readonly budget: readonly RankedDatum<BudgetPreference>[];
  };
  readonly hotelReturnPreference: {
    readonly count: number;
    readonly share: number;
  };
  readonly experienceMatches: readonly ExperienceMatch[];
  readonly experiencePortfolio: readonly ExperiencePortfolioItem[];
  readonly routes: readonly RoutePerformance[];
  readonly landmarks: readonly LandmarkReach[];
  readonly recommendations: readonly RecommendationPerformance[];
  readonly journeyInsight: {
    readonly largestAbsoluteDropLabel: string | null;
    readonly largestAbsoluteDrop: number;
    readonly largestRelativeDropLabel: string | null;
    readonly largestRelativeDropRate: number;
  };
  readonly opportunities: readonly DashboardOpportunity[];
}

const INTEREST_ORDER: readonly Interest[] = [
  "local-food",
  "photography",
  "history-architecture",
  "sea-scenery",
  "local-life",
  "hidden-places",
  "shopping",
  "nightlife",
];

const INTEREST_LABELS: Record<Interest, string> = {
  "local-food": "Yerel lezzetler",
  photography: "Fotoğraf noktaları",
  "history-architecture": "Tarih ve mimari",
  "sea-scenery": "Deniz ve manzara",
  "local-life": "Yerel yaşam",
  "hidden-places": "Gizli kalmış yerler",
  shopping: "Alışveriş",
  nightlife: "Gece hayatı",
};

const AVAILABLE_TIME_ORDER: readonly AvailableTime[] = [
  "half-day",
  "two-three-hours",
  "full-day",
  "multi-day",
];

const AVAILABLE_TIME_LABELS: Record<AvailableTime, string> = {
  "two-three-hours": "2–3 saat",
  "half-day": "Yarım gün",
  "full-day": "Tam gün",
  "multi-day": "Birkaç gün",
};

const PACE_ORDER: readonly Pace[] = ["balanced", "relaxed", "intense"];

const PACE_LABELS: Record<Pace, string> = {
  balanced: "Dengeli tempo",
  relaxed: "Rahat tempo",
  intense: "Yoğun tempo",
};

const COMPANION_ORDER: readonly Companion[] = [
  "partner",
  "family",
  "friends",
  "solo",
];

const COMPANION_LABELS: Record<Companion, string> = {
  partner: "Partneriyle",
  family: "Ailesiyle",
  friends: "Arkadaşlarıyla",
  solo: "Tek başına",
};

const BUDGET_ORDER: readonly BudgetPreference[] = [
  "balanced",
  "premium",
  "economic",
  "custom",
];

const BUDGET_LABELS: Record<BudgetPreference, string> = {
  balanced: "Dengeli bütçe",
  premium: "Konforlu bütçe",
  economic: "Ekonomik bütçe",
  custom: "Özel bütçe",
};

const ROUTE_ORDER: readonly KaleiciPlanId[] = [
  "quick-discovery",
  "history-culture",
  "photo-sunset",
  "kaleici-full",
];

const ROUTE_LABELS: Record<KaleiciPlanId, string> = {
  "quick-discovery": "Hızlı Kaleiçi Keşfi",
  "history-culture": "Tarih ve Kültür Rotası",
  "photo-sunset": "Fotoğraf ve Gün Batımı",
  "kaleici-full": "Eksiksiz Kaleiçi",
};

const LANDMARK_ORDER: readonly RouteStopId[] = [
  "hadrian-gate",
  "hesapci-street",
  "kesik-minare",
  "hidirlik-tower",
  "old-marina",
  "yivli-minaret",
];

const LANDMARK_LABELS: Record<RouteStopId, string> = {
  "hadrian-gate": "Hadrian Kapısı",
  "hesapci-street": "Hesapçı Sokak",
  "kesik-minare": "Kesik Minare",
  "hidirlik-tower": "Hıdırlık Kulesi",
  "old-marina": "Eski Liman",
  "yivli-minaret": "Yivli Minare",
};

const RECOMMENDATION_ORDER: readonly StaticRecommendationId[] = [
  "kaleici-flavour-break",
  "demo-hotel-return",
];

const RECOMMENDATION_LABELS: Record<StaticRecommendationId, string> = {
  "kaleici-flavour-break": "Kaleiçi lezzet molası",
  "demo-hotel-return": "Otele dönüş seçeneği",
};

const RECOMMENDATION_SOURCES: Record<
  StaticRecommendationId,
  RecommendationPerformance["source"]
> = {
  "kaleici-flavour-break": "city",
  "demo-hotel-return": "hotel",
};

const EXPERIENCE_MATCH_ORDER: readonly AntalyaExperienceId[] = [
  "kaleici-pilot",
  "konyaalti-sunset",
  "perge",
  "duden-lara",
  "side",
  "termessos",
];

type NonReadyExperienceId = Exclude<AntalyaExperienceId, "kaleici-pilot">;

const COVERAGE_GAP_COPY: Record<
  NonReadyExperienceId,
  { readonly title: string; readonly action: string }
> = {
  "konyaalti-sunset": {
    title: "Konyaaltı sahil deneyimini doğrulama testine aç",
    action:
      "Misafir tercih akışında Konyaaltı konsept kartını göster ve seçilme oranını ölç.",
  },
  "duden-lara": {
    title: "Düden–Lara sahil deneyimini doğrulama testine aç",
    action:
      "Misafir tercih akışında Düden–Lara konsept kartını göster ve seçilme oranını ölç.",
  },
  perge: {
    title: "Perge antik kent deneyimini doğrulama testine aç",
    action:
      "Misafir tercih akışında Perge konsept kartını göster ve seçilme oranını ölç.",
  },
  termessos: {
    title: "Termessos deneyimini doğrulama testine aç",
    action:
      "Misafir tercih akışında Termessos konsept kartını göster ve seçilme oranını ölç.",
  },
  side: {
    title: "Side deneyimini doğrulama testine aç",
    action:
      "Misafir tercih akışında Side konsept kartını göster ve seçilme oranını ölç.",
  },
};

function percentage(value: number, total: number): number {
  return total > 0 ? Math.round((value / total) * 100) : 0;
}

function rankValues<TId extends string>(
  preferences: readonly DashboardPreferences[],
  order: readonly TId[],
  labels: Record<TId, string>,
  selectValues: (preference: DashboardPreferences) => readonly TId[],
): readonly RankedDatum<TId>[] {
  if (preferences.length === 0) {
    return [];
  }

  return order
    .map((id, orderIndex) => {
      const count = preferences.reduce((total, preference) => {
        const values = new Set(selectValues(preference));
        return total + (values.has(id) ? 1 : 0);
      }, 0);

      return {
        id,
        label: labels[id],
        count,
        share: percentage(count, preferences.length),
        orderIndex,
      };
    })
    .filter((datum) => datum.count > 0)
    .sort((left, right) => right.count - left.count || left.orderIndex - right.orderIndex)
    .map((datum) => ({
      id: datum.id,
      label: datum.label,
      count: datum.count,
      share: datum.share,
    }));
}

function topPreference<TId extends string>(
  preferences: readonly DashboardPreferences[],
  order: readonly TId[],
  labels: Record<TId, string>,
  selectValue: (preference: DashboardPreferences) => TId,
): RankedDatum<TId> | null {
  return rankValues(
    preferences,
    order,
    labels,
    (preference) => [selectValue(preference)],
  )[0] ?? null;
}

function buildExperienceMatches(
  sessions: readonly AnonymousGuestSession[],
  preferencesCompleted: number,
): readonly ExperienceMatch[] {
  return ANTALYA_EXPERIENCES.map((experience) => {
    const count = sessions.filter(
      (session) =>
        session.preferencesCompleted &&
        session.matchedExperienceId === experience.id,
    ).length;

    return {
      id: experience.id,
      label: experience.area,
      area: experience.area,
      status: experience.status,
      count,
      share: percentage(count, preferencesCompleted),
      orderIndex: EXPERIENCE_MATCH_ORDER.indexOf(experience.id),
    };
  })
    .filter((match) => match.count > 0)
    .sort(
      (left, right) =>
        right.count - left.count || left.orderIndex - right.orderIndex,
    )
    .map(({ id, label, area, status, count, share }) => ({
      id,
      label,
      area,
      status,
      count,
      share,
    }));
}

function buildExperiencePortfolio(
  matches: readonly ExperienceMatch[],
  pilotStarts: number,
  pilotCompletions: number,
): readonly ExperiencePortfolioItem[] {
  return ANTALYA_EXPERIENCES.map((experience) => {
    const match = matches.find(({ id }) => id === experience.id);

    return {
      ...experience,
      matchCount: match?.count ?? 0,
      matchShare: match?.share ?? 0,
      performance:
        experience.status === "ready-pilot"
          ? { starts: pilotStarts, completions: pilotCompletions }
          : null,
    };
  });
}

function buildRoutes(
  sessions: readonly AnonymousGuestSession[],
  routeStarts: number,
): readonly RoutePerformance[] {
  return ROUTE_ORDER.map((id, orderIndex) => {
    const matchingSessions = sessions.filter(
      (session) => session.pilotRouteId === id,
    );
    const completions = matchingSessions.filter(
      (session) => session.pilotRouteCompleted,
    ).length;

    return {
      id,
      label: ROUTE_LABELS[id],
      starts: matchingSessions.length,
      completions,
      completionRate: percentage(completions, matchingSessions.length),
      share: percentage(matchingSessions.length, routeStarts),
      lowSample: matchingSessions.length < 10,
      orderIndex,
    };
  })
    .filter((route) => route.starts > 0)
    .sort(
      (left, right) =>
        right.starts - left.starts || left.orderIndex - right.orderIndex,
    )
    .map((route) => ({
      id: route.id,
      label: route.label,
      starts: route.starts,
      completions: route.completions,
      completionRate: route.completionRate,
      share: route.share,
      lowSample: route.lowSample,
    }));
}

function buildLandmarks(
  sessions: readonly AnonymousGuestSession[],
): readonly LandmarkReach[] {
  return LANDMARK_ORDER.map((id) => {
    const eligibleSessions = sessions.filter((session) => {
      if (!session.pilotRouteId) {
        return false;
      }

      return getKaleiciRoute(session.pilotRouteId).stops.some(
        (stop) => stop.id === id,
      );
    });
    const count = sessions.filter((session) =>
      session.pilotStopInteractions.includes(id),
    ).length;

    return {
      id,
      label: LANDMARK_LABELS[id],
      count,
      share: percentage(count, eligibleSessions.length),
      eligibleStarts: eligibleSessions.length,
    };
  }).filter((datum) => datum.eligibleStarts > 0);
}

function buildRecommendations(
  sessions: readonly AnonymousGuestSession[],
): readonly RecommendationPerformance[] {
  return RECOMMENDATION_ORDER.map((id) => {
    const events = sessions.flatMap((session) =>
      session.recommendationEvents.filter((event) => event.id === id),
    );
    const accepts = events.filter((event) => event.outcome === "accepted").length;
    const skips = events.filter((event) => event.outcome === "skipped").length;

    return {
      id,
      label: RECOMMENDATION_LABELS[id],
      source: RECOMMENDATION_SOURCES[id],
      impressions: events.length,
      accepts,
      skips,
      acceptanceRate: percentage(accepts, events.length),
    };
  }).filter((recommendation) => recommendation.impressions > 0);
}

function buildJourneyInsight(
  funnel: readonly FunnelStage[],
): DashboardSummary["journeyInsight"] {
  const transitionStages = funnel.slice(1);

  if (transitionStages.every((stage) => stage.dropOff === 0)) {
    return {
      largestAbsoluteDropLabel: null,
      largestAbsoluteDrop: 0,
      largestRelativeDropLabel: null,
      largestRelativeDropRate: 0,
    };
  }

  const largestAbsolute = transitionStages.reduce((current, stage) =>
    stage.dropOff > current.dropOff ? stage : current,
  );
  const largestRelative = transitionStages.reduce((current, stage) => {
    const currentLoss = 100 - current.stepConversion;
    const stageLoss = 100 - stage.stepConversion;
    return stageLoss > currentLoss ? stage : current;
  });

  return {
    largestAbsoluteDropLabel: largestAbsolute.label,
    largestAbsoluteDrop: largestAbsolute.dropOff,
    largestRelativeDropLabel: largestRelative.label,
    largestRelativeDropRate: 100 - largestRelative.stepConversion,
  };
}

function signalStrength(
  share: number,
  highThreshold: number,
): DashboardOpportunity["strength"] {
  return share >= highThreshold ? "Yüksek sinyal" : "Gelişen sinyal";
}

function buildOpportunities(
  experienceMatches: readonly ExperienceMatch[],
  preferencesCompleted: number,
  interests: readonly RankedDatum<Interest>[],
  hotelReturnPreference: DashboardSummary["hotelReturnPreference"],
  pilotCompletions: number,
): readonly DashboardOpportunity[] {
  const opportunities: DashboardOpportunity[] = [];
  const coverageGap = experienceMatches.find(
    (match): match is ExperienceMatch & { readonly id: NonReadyExperienceId } =>
      match.status !== "ready-pilot",
  );
  const localFood = interests.find((interest) => interest.id === "local-food");

  if (coverageGap) {
    const copy = COVERAGE_GAP_COPY[coverageGap.id];

    opportunities.push({
      id: "experience-gap",
      category: "Antalya deneyim ağı",
      strength: "Yüksek sinyal",
      title: copy.title,
      evidence: `${coverageGap.count} / ${preferencesCompleted} tamamlanan demo tercihi ${coverageGap.label} konseptiyle eşleşti; bu deneyim henüz hazır değil.`,
      action: copy.action,
    });
  }

  if (localFood && localFood.share >= 40) {
    opportunities.push({
      id: "local-food",
      category: "Kaleiçi pilot optimizasyonu",
      strength: signalStrength(localFood.share, 55),
      title: "Yerel lezzet molasını doğru rotada göster",
      evidence: `Tamamlanan tercihlerde yerel lezzet seçimi %${localFood.share}.`,
      action:
        "Kaleiçi pilotunda yerel lezzet molasını bağlama göre göster.",
    });
  }

  if (pilotCompletions > 0 && hotelReturnPreference.count > 0) {
    opportunities.push({
      id: "hotel-return",
      category: "Otel hizmeti",
      strength: signalStrength(hotelReturnPreference.share, 55),
      title: "Kaleiçi pilotu sonunda otele dönüşü test et",
      evidence: `Tamamlanan tercihlerde otele dönüş tercihi %${hotelReturnPreference.share}.`,
      action:
        "Uygun Kaleiçi pilot rotalarının sonunda otele dönüş hizmetini göster.",
    });
  }

  return opportunities;
}

export function buildDashboardSummary(
  sessions: readonly AnonymousGuestSession[],
): DashboardSummary {
  const preferences = sessions.flatMap((session) =>
    session.preferencesCompleted && session.preferences
      ? [session.preferences]
      : [],
  );
  const scans = sessions.length;
  const preferencesCompleted = preferences.length;
  const pilotStarts = sessions.filter((session) => session.pilotRouteId).length;
  const pilotCompletions = sessions.filter(
    (session) => session.pilotRouteId && session.pilotRouteCompleted,
  ).length;
  const returnToHotelCount = sessions.filter(
    (session) => session.preferencesCompleted && session.returnToHotel,
  ).length;
  const interests = rankValues(
    preferences,
    INTEREST_ORDER,
    INTEREST_LABELS,
    (preference) => preference.interests,
  );
  const experienceMatches = buildExperienceMatches(
    sessions,
    preferencesCompleted,
  );
  const experiencePortfolio = buildExperiencePortfolio(
    experienceMatches,
    pilotStarts,
    pilotCompletions,
  );
  const routes = buildRoutes(sessions, pilotStarts);
  const landmarks = buildLandmarks(sessions);
  const recommendations = buildRecommendations(sessions);
  const funnel: readonly FunnelStage[] = [
    {
      id: "scans",
      label: "QR taraması",
      count: scans,
      stepConversion: scans > 0 ? 100 : 0,
      totalConversion: scans > 0 ? 100 : 0,
      dropOff: 0,
    },
    {
      id: "preferences",
      label: "Tercihler tamamlandı",
      count: preferencesCompleted,
      stepConversion: percentage(preferencesCompleted, scans),
      totalConversion: percentage(preferencesCompleted, scans),
      dropOff: Math.max(0, scans - preferencesCompleted),
    },
    {
      id: "starts",
      label: "Hazır pilot başladı",
      count: pilotStarts,
      stepConversion: percentage(pilotStarts, preferencesCompleted),
      totalConversion: percentage(pilotStarts, scans),
      dropOff: Math.max(0, preferencesCompleted - pilotStarts),
    },
    {
      id: "completions",
      label: "Hazır pilot tamamlandı",
      count: pilotCompletions,
      stepConversion: percentage(pilotCompletions, pilotStarts),
      totalConversion: percentage(pilotCompletions, scans),
      dropOff: Math.max(0, pilotStarts - pilotCompletions),
    },
  ];

  return {
    metrics: {
      scans,
      preferencesCompleted,
      pilotStarts,
      pilotCompletions,
    },
    funnel,
    interests,
    preferenceHighlights: {
      availableTime: topPreference(
        preferences,
        AVAILABLE_TIME_ORDER,
        AVAILABLE_TIME_LABELS,
        (preference) => preference.availableTime,
      ),
      pace: topPreference(
        preferences,
        PACE_ORDER,
        PACE_LABELS,
        (preference) => preference.pace,
      ),
      companion: topPreference(
        preferences,
        COMPANION_ORDER,
        COMPANION_LABELS,
        (preference) => preference.companion,
      ),
      budget: topPreference(
        preferences,
        BUDGET_ORDER,
        BUDGET_LABELS,
        (preference) => preference.budget,
      ),
    },
    preferenceDistributions: {
      availableTime: rankValues(
        preferences,
        AVAILABLE_TIME_ORDER,
        AVAILABLE_TIME_LABELS,
        (preference) => [preference.availableTime],
      ),
      pace: rankValues(
        preferences,
        PACE_ORDER,
        PACE_LABELS,
        (preference) => [preference.pace],
      ),
      companion: rankValues(
        preferences,
        COMPANION_ORDER,
        COMPANION_LABELS,
        (preference) => [preference.companion],
      ),
      budget: rankValues(
        preferences,
        BUDGET_ORDER,
        BUDGET_LABELS,
        (preference) => [preference.budget],
      ),
    },
    hotelReturnPreference: {
      count: returnToHotelCount,
      share: percentage(returnToHotelCount, preferencesCompleted),
    },
    experienceMatches,
    experiencePortfolio,
    routes,
    landmarks,
    recommendations,
    journeyInsight: buildJourneyInsight(funnel),
    opportunities: buildOpportunities(
      experienceMatches,
      preferencesCompleted,
      interests,
      {
        count: returnToHotelCount,
        share: percentage(returnToHotelCount, preferencesCompleted),
      },
      pilotCompletions,
    ),
  };
}
