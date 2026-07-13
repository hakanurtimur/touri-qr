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
  const lines = text.split(/\r?\n/);
  const locations = REQUIRED_HEADINGS.map((heading) => ({
    heading,
    indexes: lines.flatMap((line, index) => (line === heading ? [index] : [])),
  }));
  const cardinalityErrors = locations.flatMap(({ heading, indexes }) => {
    if (indexes.length === 0) return [`Missing section: ${heading}`];
    if (indexes.length > 1) return [`Duplicate section: ${heading}`];
    return [];
  });
  if (cardinalityErrors.length) return cardinalityErrors;
  for (let index = 1; index < locations.length; index += 1) {
    if (locations[index].indexes[0] < locations[index - 1].indexes[0]) {
      return [`Invalid section order near ${locations[index].heading}`];
    }
  }
  return [];
}

function attachmentReferenceErrors(text) {
  const lines = text.split(/\r?\n/);
  const referenceStart = lines.indexOf("REFERANSLAR:");
  const measurementStart = lines.indexOf("ÖLÇÜ:");
  if (referenceStart === -1 || measurementStart === -1 || measurementStart < referenceStart) return [];

  const referenceLines = lines.slice(referenceStart + 1, measurementStart).filter((line) => line.trim() !== "");
  const parsedReferences = referenceLines.map((line) =>
    line.match(/^(\d+)\.\s+(ref-(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.(?:avif|jpe?g|png|tiff?|webp))$/),
  );
  const filenames = parsedReferences.filter(Boolean).map((match) => match[2]);
  const hasExpectedSlots = parsedReferences.every(
    (match, index) =>
      match && match[1] === String(index + 1) && match[3] === String(index + 1).padStart(2, "0"),
  );
  if (
    referenceLines.length !== 5 ||
    parsedReferences.some((match) => !match) ||
    !hasExpectedSlots ||
    new Set(filenames).size !== filenames.length
  ) {
    return ["Invalid attachment references: expected exactly five complete unique filenames in slots 1-5 in order"];
  }
  return [];
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasExactFileToken(text, token) {
  const escapedToken = escapeRegExp(token);
  return new RegExp(
    `(?<![\\p{L}\\p{N}_.-])${escapedToken}(?![\\p{L}\\p{N}_-]|\\.[\\p{L}\\p{N}])`,
    "u",
  ).test(text);
}

function nodeIdentifiers(text) {
  const nodePattern =
    /(?<![\p{L}\p{N}_])((?:(?:mesh|hotspot|focus|pivot|optional)_[\p{L}\p{N}_-]+|[\p{L}\p{N}_-]+_root)(?:\.[\p{L}\p{N}_-]+)*)(?![\p{L}\p{N}_])/giu;
  return [...text.matchAll(nodePattern)].map((match) => match[1]);
}

export function validatePrompt(text, fileName) {
  const spec = ASSET_SPECS[fileName];
  if (!spec) return [`Unknown prompt file: ${fileName}`];
  const errors = sectionOrderErrors(text);
  const identifiers = nodeIdentifiers(text);
  const identifierSet = new Set(identifiers);
  if (!hasExactFileToken(text, spec.asset)) errors.push(`Missing asset name: ${spec.asset}`);
  if (!identifierSet.has(spec.root)) errors.push(`Missing root node: ${spec.root}`);
  for (const token of spec.tokens) {
    if (!identifierSet.has(token)) errors.push(`Missing required token: ${token}`);
  }
  for (const identifier of new Set(identifiers)) {
    if (!/^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/.test(identifier)) {
      errors.push(`Invalid node identifier: ${identifier}`);
    }
  }
  if (/\b(?:TBD|TODO|FIXME)\b/i.test(text) || /\[[^\]]+\]/.test(text)) {
    errors.push("Unresolved template marker detected");
  }
  errors.push(...attachmentReferenceErrors(text));
  if (!text.includes("1 Blender Unit = 1 metre")) errors.push("Missing Blender unit rule");
  if (!text.includes('Ben "hazır" demeden export alma')) errors.push("Missing export approval gate");
  return errors;
}
