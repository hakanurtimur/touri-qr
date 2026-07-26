import { describe, expect, it } from "vitest";
import { getStaticRecommendation } from "./static-recommendations";

describe("static route recommendations", () => {
  it("offers one city experience after Hesapçı Street", () => {
    const recommendation = getStaticRecommendation({
      routeId: "photo-sunset",
      stopId: "hesapci-street",
      foodInterest: true,
      budget: "balanced",
      returnToHotel: true,
      handledIds: [],
    });

    expect(recommendation).toMatchObject({
      id: "kaleici-flavour-break",
      source: "city",
      eyebrow: "TouriQR kişisel önerisi",
      prototypeLabel: "Planına eklenen demo önerisi",
      duration: "Yaklaşık +35 dk",
      actionLabel: "Rotaya ekle",
    });
  });

  it("suppresses the city break when food interest is disabled", () => {
    expect(
      getStaticRecommendation({
        routeId: "photo-sunset",
        stopId: "hesapci-street",
        foodInterest: false,
        budget: "balanced",
        returnToHotel: true,
        handledIds: [],
      }),
    ).toBeNull();
  });

  it.each([
    ["economic", "fırın", "Yaklaşık +20 dk"],
    ["balanced", "yerel", "Yaklaşık +35 dk"],
    ["comfortable", "teras", "Yaklaşık +50 dk"],
  ] as const)(
    "changes the city-break reason and duration for %s plans",
    (budget, reasonFragment, duration) => {
      const recommendation = getStaticRecommendation({
        routeId: "photo-sunset",
        stopId: "hesapci-street",
        foodInterest: true,
        budget,
        returnToHotel: false,
        handledIds: [],
      });

      expect(recommendation?.reason.toLocaleLowerCase("tr-TR")).toContain(
        reasonFragment,
      );
      expect(recommendation?.duration).toBe(duration);
    },
  );

  it("offers the hotel return service at the final photo route stop", () => {
    const recommendation = getStaticRecommendation({
      routeId: "photo-sunset",
      stopId: "old-marina",
      foodInterest: true,
      budget: "balanced",
      returnToHotel: true,
      handledIds: ["kaleici-flavour-break"],
    });

    expect(recommendation).toMatchObject({
      id: "demo-hotel-return",
      source: "hotel",
      actionLabel: "Rotaya ekle",
    });
  });

  it("does not offer hotel return when the guest disabled it", () => {
    expect(
      getStaticRecommendation({
        routeId: "photo-sunset",
        stopId: "old-marina",
        foodInterest: true,
        budget: "balanced",
        returnToHotel: false,
        handledIds: ["kaleici-flavour-break"],
      }),
    ).toBeNull();
  });

  it("never repeats a recommendation that was already handled", () => {
    expect(
      getStaticRecommendation({
        routeId: "photo-sunset",
        stopId: "hesapci-street",
        foodInterest: true,
        budget: "balanced",
        returnToHotel: true,
        handledIds: ["kaleici-flavour-break"],
      }),
    ).toBeNull();
  });
});
