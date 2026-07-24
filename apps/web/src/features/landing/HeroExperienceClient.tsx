"use client";

import dynamic from "next/dynamic";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createHeroPose, writeHeroPose } from "./hero-motion";
import styles from "./landing.module.css";
import { useHeroScroll } from "./useHeroScroll";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

type HeroStatus = "loading" | "ready" | "failed";

type HeroCanvasErrorBoundaryProps = {
  children: ReactNode;
  onError: () => void;
};

class HeroCanvasErrorBoundary extends Component<
  HeroCanvasErrorBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const noInvalidate = () => undefined;

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");

    return Boolean(
      canvas.getContext("webgl2", { powerPreference: "high-performance" }) ??
        canvas.getContext("webgl", { powerPreference: "high-performance" }),
    );
  } catch {
    return false;
  }
}

export default function HeroExperienceClient() {
  const boundaryRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const invalidateRef = useRef<() => void>(noInvalidate);
  const pose = useMemo(() => writeHeroPose(createHeroPose(), 0), []);
  const [canRenderCanvas, setCanRenderCanvas] = useState(false);
  const [status, setStatus] = useState<HeroStatus>("loading");

  const handleReady = useCallback(() => {
    setStatus((current) => (current === "failed" ? current : "ready"));
  }, []);
  const handleFailure = useCallback(() => {
    setStatus("failed");
  }, []);

  useHeroScroll({ boundaryRef, progressRef, invalidateRef });

  useEffect(() => {
    const availabilityFrame = window.requestAnimationFrame(() => {
      if (supportsWebGL()) {
        setCanRenderCanvas(true);
      } else {
        handleFailure();
      }
    });

    return () => window.cancelAnimationFrame(availabilityFrame);
  }, [handleFailure]);

  useEffect(() => {
    const sceneSlot = boundaryRef.current?.closest<HTMLElement>(
      "[data-hero-scene-slot]",
    );

    if (status === "ready") {
      sceneSlot?.setAttribute("data-webgl-ready", "true");
    } else {
      sceneSlot?.removeAttribute("data-webgl-ready");
    }

    return () => {
      sceneSlot?.removeAttribute("data-webgl-ready");
    };
  }, [status]);

  return (
    <div
      ref={boundaryRef}
      className={styles.heroExperience}
      aria-hidden="true"
      data-hero-experience
      data-hero-status={status}
    >
      {canRenderCanvas && (
        <HeroCanvasErrorBoundary onError={handleFailure}>
          <HeroCanvas
            invalidateRef={invalidateRef}
            onReady={handleReady}
            pose={pose}
            progressRef={progressRef}
          />
        </HeroCanvasErrorBoundary>
      )}
      {status === "loading" && (
        <div className={styles.heroCanvasLoading}>
          <span />
        </div>
      )}
    </div>
  );
}
