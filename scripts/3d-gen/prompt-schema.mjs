export const REQUIRED_HEADINGS = [
  "ASSET:",
  "REFERANSLAR:",
  "ÖLÇÜ:",
  "BİREBİR KORU:",
  "DEĞİŞTİRİLEBİLİR:",
  "MODÜLER PARÇALAR:",
  "HAREKETLER:",
  "MATERYALLER:",
  "THREE.JS KURALLARI:",
  "OPTİMİZASYON:",
  "EXPORT:",
  "ONAY KAPILARI:",
  "KESİNLİKLE YAPMA:",
];

export const ASSET_SPECS = {
  "01-hadrian-gate.md": {
    id: "hadrian",
    asset: "hadrian-gate.glb",
    root: "hadrian_gate_root",
    tokens: ["mesh_arch_left", "hotspot_triple_arches", "focus_triple_arches"],
  },
  "02-hesapci-street.md": {
    id: "hesapci",
    asset: "hesapci-street.glb",
    root: "hesapci_street_root",
    tokens: ["mesh_street_base", "hotspot_ancient_axis", "focus_ancient_axis"],
  },
  "03-kesik-minare.md": {
    id: "kesik",
    asset: "kesik-minare.glb",
    root: "kesik_minare_root",
    tokens: ["mesh_main_mass", "hotspot_layered_site", "focus_layered_site"],
  },
  "04-hidirlik-tower.md": {
    id: "hidirlik",
    asset: "hidirlik-tower.glb",
    root: "hidirlik_tower_root",
    tokens: ["mesh_square_podium", "hotspot_square_and_circle", "focus_square_and_circle"],
  },
  "05-yivli-minaret.md": {
    id: "yivli",
    asset: "yivli-minaret.glb",
    root: "yivli_minaret_root",
    tokens: ["mesh_fluted_shaft", "hotspot_fluted_shaft", "focus_fluted_shaft"],
  },
  "06-old-marina.md": {
    id: "marina",
    asset: "old-marina.glb",
    root: "old_marina_root",
    tokens: [
      "mesh_water_proxy",
      "pivot_boat_01_bob",
      "hotspot_natural_cove",
      "focus_natural_cove",
    ],
  },
};

function sectionOrderErrors(text) {
  const indexes = REQUIRED_HEADINGS.map((heading) => ({ heading, index: text.indexOf(heading) }));
  const missing = indexes.filter(({ index }) => index === -1).map(({ heading }) => `Missing section: ${heading}`);
  if (missing.length) return missing;
  for (let index = 1; index < indexes.length; index += 1) {
    if (indexes[index].index < indexes[index - 1].index) {
      return [`Invalid section order near ${indexes[index].heading}`];
    }
  }
  return [];
}

export function validatePrompt(text, fileName) {
  const spec = ASSET_SPECS[fileName];
  if (!spec) return [`Unknown prompt file: ${fileName}`];
  const errors = sectionOrderErrors(text);
  if (!text.includes(spec.asset)) errors.push(`Missing asset name: ${spec.asset}`);
  if (!text.includes(spec.root)) errors.push(`Missing root node: ${spec.root}`);
  for (const token of spec.tokens) {
    if (!text.includes(token)) errors.push(`Missing required token: ${token}`);
  }
  if (/\b(?:TBD|TODO|FIXME)\b/i.test(text) || /\[[^\]]+\]/.test(text)) {
    errors.push("Unresolved template marker detected");
  }
  const referenceStart = text.indexOf("REFERANSLAR:");
  const measurementStart = text.indexOf("ÖLÇÜ:");
  const references = text.slice(referenceStart, measurementStart);
  for (let number = 1; number <= 5; number += 1) {
    if (!new RegExp(`^${number}\\.\\s+ref-0${number}-`, "m").test(references)) {
      errors.push(`Missing attachment reference slot ${number}`);
    }
  }
  if (!text.includes("1 Blender Unit = 1 metre")) errors.push("Missing Blender unit rule");
  if (!text.includes('Ben "hazır" demeden export alma')) errors.push("Missing export approval gate");
  return errors;
}
