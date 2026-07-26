export type PilotStopId =
  | "hadrian-gate"
  | "hesapci-street"
  | "kesik-minare"
  | "hidirlik-tower"
  | "yivli-minaret"
  | "old-marina";

export interface LandingRoute {
  readonly id: "quick-discovery" | "history-culture" | "photo-sunset";
  readonly name: string;
  readonly duration: "30–35 dk" | "60 dk";
  readonly intent: string;
  readonly stopIds: readonly PilotStopId[];
}

export interface PilotStop {
  readonly id: PilotStopId;
  readonly name: string;
  readonly status: "model-ready" | "expansion";
  readonly description: string;
}

export const LANDING_EXCHANGE = {
  title: "Misafir için sürtünmesiz. İşletme için karar bağlamı.",
  introduction:
    "Misafir hesap ve uygulama olmadan tercihine göre keşfeder; işletme anonim deney sinyallerini somut bir sonraki adıma dönüştürür.",
  visitor: {
    title: "Misafir için",
    description:
      "Hesap ve uygulama gerektirmeden, tercihe göre ilerleyen sade keşif.",
  },
  business: {
    title: "İşletme için",
    description:
      "Anonim deney sinyalleri ve somut bir sonraki adım için okunabilir karar bağlamı.",
  },
} as const;

export const LANDING_FLOW = [
  {
    label: "Okut",
    description: "Temas noktasındaki QR işaretiyle deneyimi tarayıcıda aç.",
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
] as const;

export const OPERATOR_SIGNALS = [
  "Tarama sinyalleri",
  "Rota başlangıçları",
  "Durak etkileşimi",
  "Tamamlanma",
] as const;

export const LANDING_SECTION_COPY = {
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
  footerPilotNote:
    "Demo veri · Kaleiçi hazır pilot · Diğer Antalya deneyimleri planlanıyor.",
} as const;

export const LANDING_ROUTES: readonly LandingRoute[] = [
  {
    id: "quick-discovery",
    name: "Hızlı keşif",
    duration: "30–35 dk",
    intent: "Kaleiçi'ne gir, sokağın ritmini izle ve denize bakan kulede bitir.",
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
] as const;

export const PILOT_STOPS: readonly PilotStop[] = [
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
] as const;
