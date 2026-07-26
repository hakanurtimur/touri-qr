"use client";

import { useRef } from "react";
import { useHeroScroll } from "./useHeroScroll";
import styles from "./hero.module.css";

export default function LandingMotionClient() {
  const boundaryRef = useRef<HTMLDivElement>(null);

  useHeroScroll({ boundaryRef });

  return (
    <div
      ref={boundaryRef}
      className={styles.motionController}
      aria-hidden="true"
      data-landing-motion-controller
    />
  );
}
