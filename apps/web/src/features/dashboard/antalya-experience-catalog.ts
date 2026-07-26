export type AntalyaExperienceId =
  | "kaleici-pilot"
  | "konyaalti-sunset"
  | "duden-lara"
  | "perge"
  | "termessos"
  | "side";

export type AntalyaExperienceStatus = "ready-pilot" | "planned" | "candidate";

export interface AntalyaExperienceDefinition {
  readonly id: AntalyaExperienceId;
  readonly name: string;
  readonly area: string;
  readonly status: AntalyaExperienceStatus;
  readonly themes: readonly string[];
  readonly previewHref: string | null;
}

export const ANTALYA_EXPERIENCES: readonly AntalyaExperienceDefinition[] = [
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
];

export function getAntalyaExperience(
  id: AntalyaExperienceId,
): AntalyaExperienceDefinition {
  const experience = ANTALYA_EXPERIENCES.find((item) => item.id === id);
  if (!experience) {
    throw new Error(`Antalya deneyimi bulunamadı: ${id}`);
  }
  return experience;
}
