import type { Metadata } from "next";
import { RouteExperienceClient } from "@/features/route/RouteExperienceClient";
import { getKaleiciRoute } from "@/features/route/route-content";
import {
  parseRouteExperienceContext,
  type RouteExperienceSearchParams,
} from "@/features/route/route-experience-query";

interface KaleiciRouteExperiencePageProps {
  searchParams: Promise<RouteExperienceSearchParams>;
}

export async function generateMetadata({
  searchParams,
}: KaleiciRouteExperiencePageProps): Promise<Metadata> {
  const { plan } = await searchParams;
  const route = getKaleiciRoute(plan);

  return {
    title: route.name,
    description: `${route.name} içindeki ${route.stops.length} kültürel durağı dijital rota ve rehber anlatılarıyla keşfet.`,
  };
}

export default async function KaleiciRouteExperiencePage({
  searchParams,
}: KaleiciRouteExperiencePageProps) {
  const params = await searchParams;
  const context = parseRouteExperienceContext(params);
  const route = getKaleiciRoute(params.plan);

  return (
    <RouteExperienceClient
      route={route}
      mode={context.mode}
      context={context}
    />
  );
}
