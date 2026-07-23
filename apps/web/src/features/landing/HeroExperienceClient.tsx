"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import styles from "./landing.module.css";
import { useHeroScroll } from "./useHeroScroll";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className={styles.heroCanvasLoading} aria-hidden="true">
      <span />
    </div>
  ),
});

export default function HeroExperienceClient() {
  const boundaryRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useHeroScroll({ boundaryRef, progressRef });

  return (
    <div
      ref={boundaryRef}
      className={styles.heroExperience}
      aria-hidden="true"
      data-hero-experience
    >
      <HeroCanvas progressRef={progressRef} />
    </div>
  );
}
