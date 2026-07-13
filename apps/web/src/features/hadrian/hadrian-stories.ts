export type StoryKey =
  | "triple_arches"
  | "columns"
  | "upper_structure"
  | "city_threshold"
  | "towers";

export type Vec3 = readonly [number, number, number];

export interface HadrianStory {
  key: StoryKey;
  index: number;
  title: string;
  eyebrow: string;
  body: readonly [string, string];
  hotspotNode: `hotspot_${StoryKey}`;
  focusNode: `focus_${StoryKey}`;
  meshNodes: readonly string[];
  cameraOffset: Vec3;
}

export const STORY_ORDER: readonly StoryKey[] = [
  "triple_arches",
  "columns",
  "upper_structure",
  "city_threshold",
  "towers",
];

export const HADRIAN_STORIES: Readonly<Record<StoryKey, HadrianStory>> = {
  triple_arches: {
    key: "triple_arches",
    index: 1,
    title: "Üç kemerin ritmi",
    eyebrow: "Anıtsal giriş",
    body: [
      "Üç açıklık, kapının anıtsal ritmini kurar ve yapıyı tek bakışta okunur hâle getirir.",
      "MS 130'da Hadrianus'un ziyareti için yapılan bu düzen, kente giren yolcuyu törensel bir cepheyle karşılardı.",
    ],
    hotspotNode: "hotspot_triple_arches",
    focusNode: "focus_triple_arches",
    meshNodes: ["mesh_arch_left", "mesh_arch_center", "mesh_arch_right"],
    cameraOffset: [0, 1.2, 11],
  },
  columns: {
    key: "columns",
    index: 2,
    title: "Sütunların derinliği",
    eyebrow: "Törensel cephe",
    body: [
      "Ön ve arka sütun sıraları cepheye dikey ölçek, tekrar ve güçlü bir derinlik kazandırır.",
      "Hafif çaprazdan baktığında sütunların üst üste binmeden kemerleri nasıl çerçevelediğini daha net görürsün.",
    ],
    hotspotNode: "hotspot_columns",
    focusNode: "focus_columns",
    meshNodes: ["mesh_columns_front", "mesh_columns_back"],
    cameraOffset: [-7.5, 2.8, 9.5],
  },
  upper_structure: {
    key: "upper_structure",
    index: 3,
    title: "Tek cephede birleşen taş",
    eyebrow: "Üst yapı",
    body: [
      "Kemerlerin üzerindeki yatay taş kütle, üç ayrı açıklığı tek bir törensel cephede birleştirir.",
      "Korniş ve bezeme bantları, aşağıdaki güçlü düşey ritmi dengeler.",
    ],
    hotspotNode: "hotspot_upper_structure",
    focusNode: "focus_upper_structure",
    meshNodes: ["mesh_upper_structure"],
    cameraOffset: [0, 2.5, 10.5],
  },
  city_threshold: {
    key: "city_threshold",
    index: 4,
    title: "Attaleia'ya eşik",
    eyebrow: "Geçiş anı",
    body: [
      "Burası yalnızca bir kapı değil; modern Antalya'dan eski Attaleia'nın atmosferine geçiş anıdır.",
      "Merkez kemerin altından ilerlerken antik kentin Perge, Aspendos ve Side yönlerine açılan yollarını düşün.",
    ],
    hotspotNode: "hotspot_city_threshold",
    focusNode: "focus_city_threshold",
    meshNodes: ["mesh_stone_path", "mesh_gate_body"],
    cameraOffset: [0, 1.15, 8.5],
  },
  towers: {
    key: "towers",
    index: 5,
    title: "Kapıyı çerçeveleyen kuleler",
    eyebrow: "Savunma katmanı",
    body: [
      "İki yan kule, Roma kapısının günümüze kalan silüetini güçlü biçimde çerçeveler.",
      "Kapının daha sonra savunma duvarlarının arasında kalması, yapıya törensel girişten farklı bir tarih katmanı ekledi.",
    ],
    hotspotNode: "hotspot_towers",
    focusNode: "focus_towers",
    meshNodes: ["mesh_tower_left", "mesh_tower_right"],
    cameraOffset: [9, 3.5, 9],
  },
};

export const DEFAULT_CAMERA_POSITION: Vec3 = [14, 9, 18];
export const DEFAULT_CAMERA_TARGET: Vec3 = [0, 3.6, 0];
