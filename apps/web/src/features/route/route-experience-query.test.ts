import { describe, expect, it } from "vitest";
import {
  parseRouteExperienceContext,
  serializeRouteExperienceContext,
} from "./route-experience-query";

describe("route experience query", () => {
  it("uses the public defaults when no query values are supplied", () => {
    expect(parseRouteExperienceContext({})).toEqual({
      mode: "3d",
      foodInterest: true,
      budget: "balanced",
      from: "demo-hotel",
      returnToHotel: true,
    });
  });

  it("safely falls back for invalid or repeated query values", () => {
    expect(
      parseRouteExperienceContext({
        mode: "immersive",
        food: ["not-a-boolean", "false"],
        budget: "luxury",
        from: ["", "another-hotel"],
        return: "perhaps",
      }),
    ).toEqual({
      mode: "3d",
      foodInterest: true,
      budget: "balanced",
      from: "demo-hotel",
      returnToHotel: true,
    });
  });

  it("parses the public yes and hotel tokens", () => {
    expect(
      parseRouteExperienceContext({ food: "yes", return: "hotel" }),
    ).toMatchObject({ foodInterest: true, returnToHotel: true });
  });

  it("parses the public no and none tokens", () => {
    expect(
      parseRouteExperienceContext({ food: "no", return: "none" }),
    ).toMatchObject({ foodInterest: false, returnToHotel: false });
  });

  it("serializes true preferences as the public yes and hotel tokens", () => {
    expect(
      serializeRouteExperienceContext({
        mode: "3d",
        foodInterest: true,
        budget: "balanced",
        from: "demo-hotel",
        returnToHotel: true,
      }).toString(),
    ).toContain("food=yes&budget=balanced&from=demo-hotel&return=hotel");
  });

  it("serializes exactly the stable public route keys", () => {
    expect(
      serializeRouteExperienceContext({
        mode: "simple",
        foodInterest: false,
        budget: "comfortable",
        from: "kaleici-hotel",
        returnToHotel: false,
      }).toString(),
    ).toBe(
      "mode=simple&food=no&budget=comfortable&from=kaleici-hotel&return=none",
    );
  });
});
