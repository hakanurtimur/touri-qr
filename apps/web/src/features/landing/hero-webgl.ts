export const HERO_WEBGL_ATTRIBUTES: WebGLContextAttributes = {
  alpha: true,
  antialias: true,
  powerPreference: "high-performance",
};

export type WebGLContextReleaseExtension = {
  loseContext: () => void;
};

export type WebGL2ProbeContext = {
  getExtension: (
    name: "WEBGL_lose_context",
  ) => WebGLContextReleaseExtension | null;
  isContextLost: () => boolean;
};

export type WebGL2ProbeCanvas = {
  getContext: (
    type: "webgl2",
    attributes: WebGLContextAttributes,
  ) => WebGL2ProbeContext | null;
};

export function probeWebGL2(canvas: WebGL2ProbeCanvas) {
  let context: WebGL2ProbeContext | null = null;

  try {
    context = canvas.getContext("webgl2", HERO_WEBGL_ATTRIBUTES);
    return context !== null && !context.isContextLost();
  } catch {
    return false;
  } finally {
    try {
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      // A failing release must not turn capability detection into an app error.
    }
  }
}
