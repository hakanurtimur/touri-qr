import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  LANDING_EXCHANGE,
  LANDING_FLOW,
  LANDING_ROUTES,
  LANDING_SECTION_COPY,
  OPERATOR_SIGNALS,
  PILOT_STOPS,
  type PilotStopId,
} from "./landing-content";

const routeStopIds: readonly PilotStopId[] = LANDING_ROUTES.flatMap(
  (route) => route.stopIds,
);

const MODEL_READY_FILES = {
  "hadrian-gate": "hadrian-gate.glb",
  "hesapci-street": "hesapci-street.glb",
  "kesik-minare": "kesik-minare.glb",
  "hidirlik-tower": "hidirlik-tower.glb",
  "yivli-minaret": "yivli-minaret.glb",
  "old-marina": "old-marina.glb",
} as const satisfies Partial<Record<PilotStopId, string>>;

function parseGlbJson(filename: string) {
  const bytes = readFileSync(resolve(process.cwd(), "public/models", filename));

  expect(bytes.subarray(0, 4).toString("ascii"), filename).toBe("glTF");
  expect(bytes.readUInt32LE(4), filename).toBe(2);
  expect(bytes.readUInt32LE(8), filename).toBe(bytes.length);

  const jsonLength = bytes.readUInt32LE(12);
  expect(bytes.readUInt32LE(16), filename).toBe(0x4e4f534a);

  return JSON.parse(
    bytes
      .subarray(20, 20 + jsonLength)
      .toString("utf8")
      .replace(/\u0000+$/u, "")
      .trim(),
  ) as { meshes?: unknown[]; nodes?: unknown[] };
}

describe("landing content contract", () => {
  it("defines the complete visitor-to-venue landing content contract", () => {
    expect(LANDING_FLOW).toEqual([
      {
        label: "Okut",
        description:
          "Temas noktasındaki QR işaretiyle deneyimi tarayıcıda aç.",
      },
      {
        label: "Keşfet",
        description:
          "İlgine ve zamanına uygun rotayı seç; duraklar arasında kendi ritminde ilerle.",
      },
      {
        label: "İstersen derinleş",
        description:
          "Seçili duraklarda 3B anlatıyı aç; istemezsen rotana kesintisiz devam et.",
      },
    ]);
    expect(OPERATOR_SIGNALS).toEqual([
      "Tarama sinyalleri",
      "Rota başlangıçları",
      "Durak etkileşimi",
      "Tamamlanma",
    ]);
    expect(LANDING_SECTION_COPY).toEqual({
      routesTitle: "Üç niyet, tek hazır deneyim.",
      atlasTitle: "Kaleiçi’nde altı 3B durak hazır.",
      atlasLead:
        "Hazır Kaleiçi pilotundaki altı durağı rota kanıtı olarak inceleyin; 3B anlatı misafir isterse açılır.",
      atlasModelStatus: "Hazır pilot · 3B durak",
      atlasCta: "Kaleiçi misafir deneyimini aç",
      operatorTitle: "Kişisel profil değil, anonim karar bağlamı.",
      operatorLead:
        "TouriQR, hesabı olmayan ziyaretçinin hareketini kişisel profillere dönüştürmeden; temas noktası, rota başlangıcı, durak etkileşimi ve yolculuk devamlılığı üzerinden okunabilir sinyallere çevirir.",
      operatorResolution:
        "Anonim sinyaller mekâna geri döner; anlatı ve rota, ziyaretçinin ilgisine daha iyi karşılık verecek şekilde gelişir.",
      operatorCta: "Karar merkezini incele",
      operatorCtaHref: "/dashboard/demo-hotel",
      closingStatement: "Antalya için tasarlandı. Kaleiçi’nde hazır.",
      primaryCta: "Demo Admin Dashboardu",
      primaryCtaHref: "/dashboard/demo-hotel",
      secondaryCta: "Kaleiçi misafir deneyimini aç",
      secondaryCtaHref: "/hotel/demo-hotel/plan?source=landing",
      footerPhotoCreditsLabel: "Fotoğraf kredileri",
      footerPilotNote: "Demo veri · Kaleiçi hazır pilot · Diğer Antalya deneyimleri planlanıyor.",
    });

    expect(LANDING_ROUTES).toEqual([
      {
        id: "quick-discovery",
        name: "Hızlı keşif",
        duration: "30–35 dk",
        intent:
          "Kaleiçi'ne gir, sokağın ritmini izle ve denize bakan kulede bitir.",
        stopIds: ["hadrian-gate", "hesapci-street", "kesik-minare", "hidirlik-tower"],
      },
      {
        id: "history-culture",
        name: "Tarih ve kültür",
        duration: "60 dk",
        intent: "Roma Attaleia'sından Bizans, Osmanlı ve Selçuklu katmanlarına ilerle.",
        stopIds: ["hadrian-gate", "hesapci-street", "kesik-minare", "yivli-minaret"],
      },
      {
        id: "photo-sunset",
        name: "Fotoğraf ve gün batımı",
        duration: "60 dk",
        intent: "Simetriyle başla, taş sokaklardan geç, gün batımını marinada tamamla.",
        stopIds: ["hadrian-gate", "hesapci-street", "hidirlik-tower", "old-marina"],
      },
    ]);
    expect(PILOT_STOPS).toEqual([
      {
        id: "hadrian-gate",
        name: "Hadrian Kapısı",
        status: "model-ready",
        description: "Modern Antalya'dan eski Attaleia'ya açılan eşik.",
      },
      {
        id: "hesapci-street",
        name: "Hesapçı Sokak",
        status: "model-ready",
        description: "Kaleiçi'nin yaşayan sokak omurgası.",
      },
      {
        id: "kesik-minare",
        name: "Kesik Minare",
        status: "model-ready",
        description: "Aynı mekânda buluşan farklı çağların izi.",
      },
      {
        id: "hidirlik-tower",
        name: "Hıdırlık Kulesi",
        status: "model-ready",
        description: "Kaleiçi'nin denize bakan son durağı.",
      },
      {
        id: "yivli-minaret",
        name: "Yivli Minare",
        status: "model-ready",
        description: "Selçuklu katmanının kent silüetine bıraktığı güçlü iz.",
      },
      {
        id: "old-marina",
        name: "Eski Marina",
        status: "model-ready",
        description: "Taş sokakların Akdeniz'le buluştuğu gün batımı durağı.",
      },
    ]);

    const copy = JSON.stringify({
      LANDING_EXCHANGE,
      LANDING_FLOW,
      LANDING_ROUTES,
      OPERATOR_SIGNALS,
      LANDING_SECTION_COPY,
      PILOT_STOPS,
    });
    expect(copy).not.toMatch(
      /\b\d+(?:[.,]\d+)?\s*(?:%|puan|yorum|ziyaretçi|tarama|tamamlanma)\b/i,
    );
  });

  it("states the visitor and venue outcomes without metric claims", () => {
    expect(LANDING_EXCHANGE.title).toBe(
      "Misafir için sürtünmesiz. İşletme için karar bağlamı.",
    );
    expect(LANDING_EXCHANGE.introduction).toBe(
      "Misafir hesap ve uygulama olmadan tercihine göre keşfeder; işletme anonim deney sinyallerini somut bir sonraki adıma dönüştürür.",
    );
    expect(LANDING_EXCHANGE.visitor.title).toBe("Misafir için");
    expect(LANDING_EXCHANGE.visitor.description).toBe(
      "Hesap ve uygulama gerektirmeden, tercihe göre ilerleyen sade keşif.",
    );
    expect(LANDING_EXCHANGE.business.title).toBe("İşletme için");
    expect(JSON.stringify(LANDING_EXCHANGE)).toMatch(/anonim/i);
    expect(JSON.stringify(LANDING_EXCHANGE)).not.toMatch(
      /\b\d+(?:[.,]\d+)?\s*(?:%|ziyaretçi|tarama|tamamlanma)\b/i,
    );
  });

  it("frames operator signals without creating visitor profiles", () => {
    expect(LANDING_SECTION_COPY.routesTitle).toBe(
      "Üç niyet, tek hazır deneyim.",
    );
    expect(LANDING_SECTION_COPY.atlasTitle).toBe(
      "Kaleiçi’nde altı 3B durak hazır.",
    );
    expect(LANDING_SECTION_COPY.operatorTitle).toBe(
      "Kişisel profil değil, anonim karar bağlamı.",
    );
    expect(LANDING_SECTION_COPY.operatorLead).toBe(
      "TouriQR, hesabı olmayan ziyaretçinin hareketini kişisel profillere dönüştürmeden; temas noktası, rota başlangıcı, durak etkileşimi ve yolculuk devamlılığı üzerinden okunabilir sinyallere çevirir.",
    );
    expect(LANDING_SECTION_COPY.operatorResolution).toBe(
      "Anonim sinyaller mekâna geri döner; anlatı ve rota, ziyaretçinin ilgisine daha iyi karşılık verecek şekilde gelişir.",
    );
  });

  it("keeps the approved Antalya-first pilot story free of invented analytics", () => {
    expect(LANDING_ROUTES.map((route) => route.duration)).toEqual([
      "30–35 dk",
      "60 dk",
      "60 dk",
    ]);

    expect(PILOT_STOPS).toHaveLength(6);
    expect(new Set(PILOT_STOPS.map((stop) => stop.id)).size).toBe(6);
    expect(PILOT_STOPS.map((stop) => stop.id)).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
      "yivli-minaret",
      "old-marina",
    ]);
    expect(
      PILOT_STOPS.filter((stop) => stop.status === "model-ready").map((stop) => stop.id),
    ).toEqual([
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
      "yivli-minaret",
      "old-marina",
    ]);
    expect(
      PILOT_STOPS.filter((stop) => stop.status === "expansion").map((stop) => stop.id),
    ).toEqual([]);
    expect(routeStopIds).toEqual(expect.arrayContaining(PILOT_STOPS.map((stop) => stop.id)));

    const copy = JSON.stringify({
      LANDING_EXCHANGE,
      LANDING_FLOW,
      LANDING_ROUTES,
      LANDING_SECTION_COPY,
      OPERATOR_SIGNALS,
      PILOT_STOPS,
    });
    expect(copy).not.toMatch(/\b\d+(?:[.,]\d+)?\s*(?:%|puan|yorum|ziyaretçi|tarama|tamamlanma)\b/i);
  });

  it("maps every model-ready stop to a valid committed GLB with scene content", () => {
    const readyIds = PILOT_STOPS.filter(
      (stop) => stop.status === "model-ready",
    ).map((stop) => stop.id);

    expect(Object.keys(MODEL_READY_FILES)).toEqual(readyIds);

    for (const filename of Object.values(MODEL_READY_FILES)) {
      const gltf = parseGlbJson(filename);
      expect(gltf.nodes?.length, `${filename} nodes`).toBeGreaterThan(0);
      expect(gltf.meshes?.length, `${filename} meshes`).toBeGreaterThan(0);
    }
  });
});
