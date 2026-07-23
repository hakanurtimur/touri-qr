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

export interface LandingCopy {
  readonly headline: string;
  readonly supportingPromise: string;
  readonly pilotLabel: string;
  readonly platformStatement: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly flow: readonly [string, string, string];
  readonly operatorCapability: string;
  readonly closing: string;
}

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
    status: "expansion",
    description: "Platformun genişleyen içerik rotasında.",
  },
  {
    id: "old-marina",
    name: "Eski Marina",
    status: "expansion",
    description: "Platformun genişleyen içerik rotasında.",
  },
] as const;

export const LANDING_COPY: LandingCopy = {
  headline: "Antalya'yı okut. Hikâyenin içine gir.",
  supportingPromise:
    "QR noktaları tarayıcıda, hesap oluşturmadan açılan 3B hikâyeleri ve seçilmiş rotaları bir araya getirir.",
  pilotLabel: "İlk canlı deneyim: Kaleiçi",
  platformStatement:
    "Kaleiçi, TouriQR'ın sınırı değil; Antalya boyunca büyüyebilen deneyim katmanının ilk canlı kanıtı.",
  primaryCta: "Rotayı keşfet",
  secondaryCta: "Nasıl çalışır?",
  flow: ["Okut", "Keşfet", "Devam et"],
  operatorCapability:
    "TouriQR, ziyaretçi hesap açmadan tarama olaylarını, rota başlangıçlarını, durak etkileşimini ve tamamlanmayı anonim olarak anlamaya yardımcı olur.",
  closing:
    "Antalya'nın hikâyeleri tek bir durakta bitmez. İlk deneyim Kaleiçi'nde seni bekliyor.",
};
