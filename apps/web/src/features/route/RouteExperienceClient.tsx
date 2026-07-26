"use client";

import dynamic from "next/dynamic";
import type { RouteExperienceContent } from "./route-content";
import type {
  ExperienceMode,
  RouteExperienceContext,
} from "./route-experience-query";
import styles from "./route-experience.module.css";

const RouteExperience = dynamic(() => import("./RouteExperience"), {
  ssr: false,
  loading: () => (
    <div className={styles.bootScreen} role="status">
      Kaleiçi rotası hazırlanıyor…
    </div>
  ),
});

export function RouteExperienceClient({
  route,
  mode,
  context,
}: {
  route: RouteExperienceContent;
  mode: ExperienceMode;
  context: RouteExperienceContext;
}) {
  return <RouteExperience route={route} mode={mode} context={context} />;
}
