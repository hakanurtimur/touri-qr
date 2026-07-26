import { describe, expect, it } from "vitest";
import {
  ANTALYA_EXPERIENCES,
  getAntalyaExperience,
} from "./antalya-experience-catalog";

describe("ANTALYA_EXPERIENCES", () => {
  it("defines the approved Antalya experience portfolio", () => {
    expect(ANTALYA_EXPERIENCES).toEqual([
      {
        id: "kaleici-pilot",
        name: "Kaleiçi: Taş, Işık ve Liman",
        area: "Muratpaşa",
        status: "ready-pilot",
        themes: ["Culture", "local life", "photography"],
        previewHref:
          "/experience/kaleici?plan=photo-sunset&from=demo-hotel&return=hotel",
      },
      {
        id: "konyaalti-sunset",
        name: "Konyaaltı: Sahil ve Gün Batımı",
        area: "Konyaaltı",
        status: "planned",
        themes: ["Coast", "photography", "relaxed discovery"],
        previewHref: null,
      },
      {
        id: "duden-lara",
        name: "Düden’den Lara Falezlerine",
        area: "Düden–Lara",
        status: "planned",
        themes: ["Nature", "coast", "family"],
        previewHref: null,
      },
      {
        id: "perge",
        name: "Perge: Pamfilya’nın Anıtsal Caddesi",
        area: "Aksu",
        status: "candidate",
        themes: ["History", "archaeology", "photography"],
        previewHref: null,
      },
      {
        id: "termessos",
        name: "Termessos: Dağların İçindeki Antik Kent",
        area: "Döşemealtı",
        status: "candidate",
        themes: ["Nature", "history", "active discovery"],
        previewHref: null,
      },
      {
        id: "side",
        name: "Side: Sütunlardan Gün Batımına",
        area: "Manavgat",
        status: "candidate",
        themes: ["History", "coast", "photography"],
        previewHref: null,
      },
    ]);
  });

  it("exposes exactly one previewable ready pilot", () => {
    expect(ANTALYA_EXPERIENCES).toHaveLength(6);
    expect(
      ANTALYA_EXPERIENCES.filter(({ status }) => status === "ready-pilot"),
    ).toHaveLength(1);
    expect(getAntalyaExperience("kaleici-pilot")).toMatchObject({
      previewHref:
        "/experience/kaleici?plan=photo-sunset&from=demo-hotel&return=hotel",
    });
    expect(
      ANTALYA_EXPERIENCES.filter(({ status }) => status !== "ready-pilot").every(
        ({ previewHref }) => previewHref === null,
      ),
    ).toBe(true);
  });
});
