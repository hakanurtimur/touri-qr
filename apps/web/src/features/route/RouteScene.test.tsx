import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: { children: ReactNode }) => (
    <div data-canvas>{children}</div>
  ),
}));

vi.mock("@react-three/drei", () => {
  const passthrough = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Bounds: passthrough,
    CameraControls: () => <div data-controls="camera" />,
    Center: passthrough,
    ContactShadows: () => null,
    Html: passthrough,
    OrbitControls: () => <div data-controls="orbit" />,
    useBounds: () => ({
      refresh: () => ({
        clip: () => ({
          fit: () => undefined,
        }),
      }),
    }),
    useGLTF: Object.assign(
      () => ({
        scene: {
          clone: () => ({
            traverse: () => undefined,
          }),
        },
      }),
      { preload: vi.fn() },
    ),
  };
});

vi.mock("./RouteModel", () => ({
  RouteModel: ({ model }: { model: string }) => (
    <div data-model={model} />
  ),
}));

import { RouteScene } from "./RouteScene";

describe("RouteScene", () => {
  it("uses Bounds-compatible orbit controls for the fitted model camera", () => {
    const html = renderToStaticMarkup(
      <RouteScene
        model="hadrian-gate.glb"
        nextModel="hesapci-street.glb"
        reducedMotion={false}
        resetVersion={0}
      />,
    );

    expect(html).toContain('data-controls="orbit"');
    expect(html).not.toContain('data-controls="camera"');
  });
});
