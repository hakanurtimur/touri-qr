export type RouteStopId =
  | "hadrian-gate"
  | "hesapci-street"
  | "kesik-minare"
  | "hidirlik-tower"
  | "old-marina"
  | "yivli-minaret";

export type KaleiciPlanId =
  | "quick-discovery"
  | "history-culture"
  | "photo-sunset"
  | "kaleici-full";

export interface RouteGuideSample {
  readonly disclosure: "Örnek rehber yanıtı";
  readonly question: string;
  readonly answer: string;
}

export interface RouteExperienceStop {
  readonly id: RouteStopId;
  readonly name: string;
  readonly chapter: string;
  readonly title: string;
  readonly model: `${RouteStopId}.glb`;
  readonly story: readonly [string, string];
  readonly guide: RouteGuideSample;
}

export interface RouteExperienceContent {
  readonly id: KaleiciPlanId;
  readonly name: string;
  readonly duration: string;
  readonly eyebrow: string;
  readonly intro: string;
  readonly stops: readonly RouteExperienceStop[];
}

export const KALEICI_FULL_ROUTE: RouteExperienceContent = {
  id: "kaleici-full",
  name: "Kaleiçi Tam Rota",
  duration: "75 dk",
  eyebrow: "Kaleiçi · Altı duraklı örnek deneyim",
  intro:
    "Altı hazır 3B durağı tek akışta kontrol et; Roma kapısından yaşayan sokaklara, çok katmanlı yapılardan kıyıya ve Selçuklu silüetine ilerle.",
  stops: [
    {
      id: "hadrian-gate",
      name: "Hadrian Kapısı",
      chapter: "01 · Şehrin eşiği",
      title: "Simetriyle başlayan yolculuk",
      model: "hadrian-gate.glb",
      story: [
        "Üç kemerli cephe, modern Antalya’dan eski Attaleia’ya geçişi tek ve güçlü bir kadraja dönüştürür.",
        "Rotanın ilk fotoğrafında kemerlerin ritmini, sütunların derinliğini ve iki yan kulenin çerçevesini birlikte oku.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "İlk fotoğraf için nerede durmalıyım?",
        answer:
          "Üç kemeri aynı anda görebildiğin merkez aksın biraz gerisinde dur; hafif çapraz açı sütunların derinliğini daha belirgin gösterir.",
      },
    },
    {
      id: "hesapci-street",
      name: "Hesapçı Sokak",
      chapter: "02 · Yaşayan doku",
      title: "Taşın arasındaki gündelik hayat",
      model: "hesapci-street.glb",
      story: [
        "Anıtsal kapıdan sonra ölçek değişir; dar sokak, taş duvarlar ve avlulu evler yolculuğu gündelik hayatın ritmine taşır.",
        "Burada tek bir cephe yerine ışığın, gölgenin ve sokağın kıvrılarak açtığı ardışık kadrajları takip et.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "Bu sokakta hangi ayrıntıya bakmalıyım?",
        answer:
          "Üst katların sokağa doğru yaklaşan çıkmalarına ve taş yüzeylerde değişen gölge çizgilerine bak; dar sokak hissini onlar kurar.",
      },
    },
    {
      id: "kesik-minare",
      name: "Kesik Minare",
      chapter: "03 · Zaman katmanları",
      title: "Aynı yapıda buluşan çağlar",
      model: "kesik-minare.glb",
      story: [
        "Kesik Minare çevresi, Kaleiçi’nin farklı dönemlerinin aynı yapı üzerinde bıraktığı izleri birlikte okumaya davet eder.",
        "Taş örgü, açıklıklar ve minare silüeti arasında dolaşırken yapının tek bir zamana değil, üst üste gelen katmanlara ait olduğunu hatırla.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "Bu yapıda dönem farklarını nasıl okuyabilirim?",
        answer:
          "Taş renklerindeki, duvar örgüsündeki ve açıklık biçimlerindeki değişimlere bak; her farklılık yapının başka bir kullanım evresine işaret eder.",
      },
    },
    {
      id: "hidirlik-tower",
      name: "Hıdırlık Kulesi",
      chapter: "04 · Kıyı eşiği",
      title: "Taş sokaktan Akdeniz ufkuna",
      model: "hidirlik-tower.glb",
      story: [
        "Kaleiçi dokusu burada denizle buluşur; Roma döneminden kalan kule, rotanın kapalı sokak ritmini açık ufka çevirir.",
        "Kulenin güçlü geometrisini kıyı çizgisiyle birlikte düşün ve gün batımına yaklaşırken ışığın taş yüzeydeki yönünü izle.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "Kuleyi neden bu açıdan görüyoruz?",
        answer:
          "Hafif alçak ve çapraz bakış, kulenin silindir gövdesini belirginleştirirken arkasındaki Akdeniz ufkuna da yer bırakır.",
      },
    },
    {
      id: "old-marina",
      name: "Eski Marina",
      chapter: "05 · Liman katmanı",
      title: "Taş sokaklardan limana varış",
      model: "old-marina.glb",
      story: [
        "Taş sokaklardan aşağı inen rota, Antalya’nın denizle kurduğu tarihsel bağın hâlâ hissedildiği Eski Marina’da tamamlanır.",
        "Son kadrajda liman ölçeğini, kıyıdaki hareketi ve akşam ışığının su üzerinde bıraktığı yönü birlikte yakala.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "Final kadrajını nasıl kurmalıyım?",
        answer:
          "Ufuk çizgisini kadrajın üst üçte birine taşı; limanı önde tutup gün batımı ışığının seni görüntünün içine yönlendirmesine izin ver.",
      },
    },
    {
      id: "yivli-minaret",
      name: "Yivli Minare",
      chapter: "06 · Selçuklu silüeti",
      title: "Selçuklu silüetiyle final",
      model: "yivli-minaret.glb",
      story: [
        "Yivli Minare, tuğla gövdesindeki dikey yivlerle Antalya’nın kent silüetinde kolayca ayırt edilen güçlü bir odak oluşturur.",
        "Tam rota burada Roma, Bizans, Osmanlı ve Selçuklu izlerini tek yolculukta birbirine bağlayan geniş bir kent okumasına dönüşür.",
      ],
      guide: {
        disclosure: "Örnek rehber yanıtı",
        question: "Minarenin yivlerini nasıl daha iyi görebilirim?",
        answer:
          "Gövdeye tam karşıdan değil hafif çaprazdan bak; yan ışık, yivlerin oluşturduğu girinti ve çıkıntıları daha belirgin hâle getirir.",
      },
    },
  ],
};

interface KaleiciRouteDefinition {
  readonly name: string;
  readonly duration: string;
  readonly eyebrow: string;
  readonly intro: string;
  readonly stopIds: readonly RouteStopId[];
}

const KALEICI_ROUTE_DEFINITIONS: Record<
  Exclude<KaleiciPlanId, "kaleici-full">,
  KaleiciRouteDefinition
> = {
  "quick-discovery": {
    name: "Kaleiçi Hızlı Keşif",
    duration: "35 dk",
    eyebrow: "Kaleiçi · Kısa ve rahat keşif",
    intro:
      "Şehrin Roma eşiğinden denizle buluştuğu kuleye uzanan dört seçilmiş durağı, kısa ve akıcı bir 3B deneyimde keşfet.",
    stopIds: [
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "hidirlik-tower",
    ],
  },
  "history-culture": {
    name: "Kaleiçi Tarih ve Kültür",
    duration: "60 dk",
    eyebrow: "Kaleiçi · Roma’dan Selçuklu’ya",
    intro:
      "Hadrian Kapısı’ndan başlayıp yaşayan sokak ve çok katmanlı yapı üzerinden Yivli Minare’nin Selçuklu silüetine ilerle.",
    stopIds: [
      "hadrian-gate",
      "hesapci-street",
      "kesik-minare",
      "yivli-minaret",
    ],
  },
  "photo-sunset": {
    name: "Kaleiçi Fotoğraf ve Gün Batımı",
    duration: "60 dk",
    eyebrow: "Kaleiçi · Taş, ışık ve Akdeniz",
    intro:
      "Anıtsal simetriden dar sokak kadrajlarına, Hıdırlık’ın açık ufkundan marinadaki Akdeniz ışığına ilerleyen dört durak.",
    stopIds: [
      "hadrian-gate",
      "hesapci-street",
      "hidirlik-tower",
      "old-marina",
    ],
  },
};

const ROUTE_BY_ID = new Map<RouteStopId, RouteExperienceStop>(
  KALEICI_FULL_ROUTE.stops.map((stop) => [stop.id, stop]),
);

export function isKaleiciPlanId(value: unknown): value is KaleiciPlanId {
  return (
    value === "quick-discovery" ||
    value === "history-culture" ||
    value === "photo-sunset" ||
    value === "kaleici-full"
  );
}

export function getKaleiciRoute(planId: unknown): RouteExperienceContent {
  if (!isKaleiciPlanId(planId) || planId === "kaleici-full") {
    return KALEICI_FULL_ROUTE;
  }

  const definition = KALEICI_ROUTE_DEFINITIONS[planId];

  return {
    id: planId,
    name: definition.name,
    duration: definition.duration,
    eyebrow: definition.eyebrow,
    intro: definition.intro,
    stops: definition.stopIds.map((stopId) => {
      const stop = ROUTE_BY_ID.get(stopId);

      if (!stop) {
        throw new Error(`Kaleiçi rota durağı bulunamadı: ${stopId}`);
      }

      return stop;
    }),
  };
}
