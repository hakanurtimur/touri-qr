import type {
  AvailableTime,
  BudgetPreference,
  Companion,
  ExperienceStyle,
  ExperienceMode,
  FoodPreference,
  Interest,
  Pace,
  SpecialNeed,
  StartPoint,
  TransportPreference,
  WalkingPreference,
} from "./onboarding-types";

export interface OnboardingOption<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly description?: string;
}

export const COMPANION_OPTIONS: readonly OnboardingOption<Companion>[] = [
  { value: "solo", label: "Tek başıma", description: "Kendi ritmimde keşif" },
  { value: "partner", label: "Partnerimle", description: "İki kişilik dengeli plan" },
  { value: "family", label: "Ailemle", description: "Birlikte rahat bir gün" },
  { value: "friends", label: "Arkadaşlarımla", description: "Paylaşılan duraklar" },
];

export const TIME_OPTIONS: readonly OnboardingOption<AvailableTime>[] = [
  { value: "two-three-hours", label: "2–3 saat", description: "Kısa keşif" },
  { value: "half-day", label: "Yarım gün", description: "Rahat bir rota" },
  { value: "full-day", label: "Tam gün", description: "Geniş deneyim" },
  { value: "multi-day", label: "Birkaç gün", description: "Bugünden başlayalım" },
];

export const INTEREST_OPTIONS: readonly OnboardingOption<Interest>[] = [
  { value: "history-architecture", label: "Tarih ve mimari" },
  { value: "photography", label: "Fotoğraf noktaları" },
  { value: "local-food", label: "Yerel lezzetler" },
  { value: "sea-scenery", label: "Deniz ve manzara" },
  { value: "hidden-places", label: "Gizli kalmış yerler" },
  { value: "local-life", label: "Yerel yaşam" },
  { value: "shopping", label: "Alışveriş" },
  { value: "nightlife", label: "Gece hayatı" },
];

export const EXPERIENCE_STYLE_OPTIONS: readonly OnboardingOption<ExperienceStyle>[] = [
  { value: "popular", label: "Popüler noktalar" },
  { value: "local", label: "Yerel halk gibi" },
  { value: "hidden", label: "Daha az bilinen" },
  { value: "mixed", label: "Hepsinden biraz" },
];

export const PACE_OPTIONS: readonly OnboardingOption<Pace>[] = [
  {
    value: "relaxed",
    label: "Rahat",
    description: "Acele etmeden, uzun molalarla",
  },
  {
    value: "balanced",
    label: "Dengeli",
    description: "Gezmek ve dinlenmek için yeterli zaman",
  },
  {
    value: "intense",
    label: "Yoğun",
    description: "Daha kısa sürede daha çok durak",
  },
];

export const WALKING_OPTIONS: readonly OnboardingOption<WalkingPreference>[] = [
  { value: "minimum", label: "Minimum", description: "Kısa yürüyüşler" },
  { value: "medium", label: "Orta", description: "Dengeli mesafe" },
  { value: "high", label: "Bol yürüyüş", description: "Uzun keşif" },
];

export const TRANSPORT_OPTIONS: readonly OnboardingOption<TransportPreference>[] = [
  { value: "automatic", label: "Benim için seç" },
  { value: "walking", label: "Yürüyerek" },
  { value: "public-transport", label: "Toplu taşıma" },
  { value: "taxi", label: "Taksi" },
  { value: "car", label: "Kendi aracım" },
];

export const NEED_OPTIONS: readonly OnboardingOption<SpecialNeed>[] = [
  { value: "children", label: "Çocuklarla geziyorum" },
  { value: "accessibility", label: "Erişilebilir rota gerekli" },
  { value: "pet", label: "Evcil hayvanımla geziyorum" },
  { value: "avoid-long-walks", label: "Uzun yürüyüşlerden kaçınmalıyım" },
  { value: "none", label: "Özel bir ihtiyacım yok" },
];

export const BUDGET_OPTIONS: readonly OnboardingOption<BudgetPreference>[] = [
  {
    value: "economic",
    label: "Ekonomik",
    description: "Ücretsiz ve uygun seçenekler",
  },
  {
    value: "balanced",
    label: "Dengeli",
    description: "Fiyat ve deneyim dengesi",
  },
  {
    value: "premium",
    label: "Premium",
    description: "Daha özel deneyimler",
  },
  {
    value: "custom",
    label: "Tutar gireceğim",
    description: "Kişi başı günlük bütçe",
  },
];

export const FOOD_OPTIONS: readonly OnboardingOption<FoodPreference>[] = [
  { value: "anything", label: "Her şeyi yerim" },
  { value: "vegetarian", label: "Vejetaryen" },
  { value: "vegan", label: "Vegan" },
  { value: "halal", label: "Helal" },
  { value: "gluten-free", label: "Glütensiz" },
  { value: "no-food", label: "Yemek önerisi istemiyorum" },
];

export const START_OPTIONS: readonly OnboardingOption<StartPoint>[] = [
  {
    value: "hotel",
    label: "Bu otelden başla",
    description: "TouriQR Demo Hotel",
  },
  {
    value: "custom",
    label: "Farklı konum seç",
    description: "Başka bir başlangıç yaz",
  },
];

export const EXPERIENCE_MODE_OPTIONS: readonly OnboardingOption<ExperienceMode>[] = [
  {
    value: "simple",
    label: "Hafif rota",
    description: "Sınırlı veriyle ve uyumlu olmayan cihazlarda daha rahat çalışır.",
  },
  {
    value: "3d",
    label: "3B sürükleyici",
    description: "Durakları üç boyutlu olarak keşfetmek için daha fazla veri kullanır.",
  },
];

export const STOP_NAMES = {
  "hadrian-gate": "Hadrian Kapısı",
  "hesapci-street": "Hesapçı Sokak",
  "kesik-minare": "Kesik Minare",
  "hidirlik-tower": "Hıdırlık Kulesi",
  "old-marina": "Eski Marina",
  "yivli-minaret": "Yivli Minare",
} as const;
