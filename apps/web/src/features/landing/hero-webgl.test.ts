import { describe, expect, it } from "vitest";
import {
  HERO_WEBGL_ATTRIBUTES,
  probeWebGL2,
  type WebGL2ProbeCanvas,
  type WebGL2ProbeContext,
} from "./hero-webgl";

describe("hero WebGL2 probe", () => {
  it("accepts a healthy WebGL2 context with Canvas attributes and releases it", () => {
    let released = 0;
    let requestedType = "";
    let requestedAttributes: WebGLContextAttributes | undefined;
    const context: WebGL2ProbeContext = {
      getExtension: () => ({
        loseContext: () => {
          released += 1;
        },
      }),
      isContextLost: () => false,
    };
    const canvas: WebGL2ProbeCanvas = {
      getContext: (type, attributes) => {
        requestedType = type;
        requestedAttributes = attributes;
        return context;
      },
    };

    expect(probeWebGL2(canvas)).toBe(true);
    expect(requestedType).toBe("webgl2");
    expect(requestedAttributes).toEqual(HERO_WEBGL_ATTRIBUTES);
    expect(released).toBe(1);
  });

  it("rejects a lost WebGL2 context and still releases it", () => {
    let released = 0;
    const context: WebGL2ProbeContext = {
      getExtension: () => ({
        loseContext: () => {
          released += 1;
        },
      }),
      isContextLost: () => true,
    };

    expect(probeWebGL2({ getContext: () => context })).toBe(false);
    expect(released).toBe(1);
  });
});
