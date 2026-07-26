export type ExperienceMode = "simple" | "3d";

export type ExperienceBudget = "economic" | "balanced" | "comfortable";

export type RouteExperienceContext = {
  mode: ExperienceMode;
  foodInterest: boolean;
  budget: ExperienceBudget;
  from: string;
  returnToHotel: boolean;
};

export type RouteExperienceSearchParams = Record<
  string,
  string | string[] | undefined
>;

const DEFAULT_ROUTE_EXPERIENCE_CONTEXT: RouteExperienceContext = {
  mode: "3d",
  foodInterest: true,
  budget: "balanced",
  from: "demo-hotel",
  returnToHotel: true,
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseBoolean(value: string | undefined, fallback: boolean) {
  if (value === "true") return true;
  if (value === "false") return false;

  return fallback;
}

function isExperienceMode(value: string | undefined): value is ExperienceMode {
  return value === "simple" || value === "3d";
}

function isExperienceBudget(value: string | undefined): value is ExperienceBudget {
  return value === "economic" || value === "balanced" || value === "comfortable";
}

export function parseRouteExperienceContext(
  searchParams: RouteExperienceSearchParams,
): RouteExperienceContext {
  const mode = firstValue(searchParams.mode);
  const food = firstValue(searchParams.food);
  const budget = firstValue(searchParams.budget);
  const from = firstValue(searchParams.from)?.trim();
  const returnToHotel = firstValue(searchParams.return);

  return {
    mode: isExperienceMode(mode) ? mode : DEFAULT_ROUTE_EXPERIENCE_CONTEXT.mode,
    foodInterest: parseBoolean(food, DEFAULT_ROUTE_EXPERIENCE_CONTEXT.foodInterest),
    budget: isExperienceBudget(budget)
      ? budget
      : DEFAULT_ROUTE_EXPERIENCE_CONTEXT.budget,
    from: from || DEFAULT_ROUTE_EXPERIENCE_CONTEXT.from,
    returnToHotel: parseBoolean(
      returnToHotel,
      DEFAULT_ROUTE_EXPERIENCE_CONTEXT.returnToHotel,
    ),
  };
}

export function serializeRouteExperienceContext(
  context: RouteExperienceContext,
) {
  return new URLSearchParams({
    mode: context.mode,
    food: String(context.foodInterest),
    budget: context.budget,
    from: context.from,
    return: String(context.returnToHotel),
  });
}
