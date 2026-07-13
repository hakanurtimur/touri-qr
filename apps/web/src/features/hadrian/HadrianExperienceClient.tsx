"use client";

import dynamic from "next/dynamic";

const HadrianExperience = dynamic(() => import("./HadrianExperience"), {
  ssr: false,
  loading: () => <div className="boot-screen">3D deneyim hazırlanıyor…</div>,
});

export function HadrianExperienceClient() {
  return <HadrianExperience />;
}
