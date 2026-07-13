# 3D Gen Final Prompt Package Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce six reference-backed, copy-ready 3D Gen prompts and matching attachment manifests for the approved Kaleiçi GLB set.

**Architecture:** The approved Story Bible remains the narrative and node source of truth. Each asset gets one prompt file and one five-slot reference manifest; a dependency-free Node validator enforces section order, attachment naming, required nodes, unit/export rules, and the absence of unresolved template markers. Downloaded reference images live under `output/3d-gen/reference-packs/` and are not committed, while their licenses and source URLs are committed in the manifests.

**Tech Stack:** Markdown, Node.js 22 built-ins (`node:test`, `node:assert`, `node:fs`, `node:path`), glTF 2.0/GLB conventions, Blender meter scale, Three.js runtime node conventions.

## Global Constraints

- The authoritative spec is `docs/superpowers/specs/2026-07-13-kaleici-landmark-story-bible-design.md`.
- Final prompt files must use the exact Section 11 heading order.
- Every prompt references exactly five attachment filenames in slots 1 through 5.
- Reference images must be present-day, mutually consistent, and licensed as CC0, CC BY, CC BY-SA, Public Domain, or supplied/owned by the user.
- Pre-restoration and post-restoration Kesik Minare references must never be mixed.
- Node names use lowercase ASCII `snake_case`; no spaces, Turkish characters, or `.001` suffixes.
- Blender authoring is Z-up with `1 Blender Unit = 1 metre`; the root is not manually rotated for Three.js.
- Story text, hotspot UI, glow, camera, light, floor, and background stay outside the GLB.
- No landmark receives invented doors, wheels, LED slots, mechanical animation, or historical reconstruction.
- GLB keyframe animation is forbidden; Old Marina boat motion is runtime-only through named pivots.
- The generator must not export until reference, blockout, hierarchy, and material gates have been approved.
- Downloaded reference images stay in `output/3d-gen/reference-packs/`; only manifests and prompts are committed.

---

## File map

```text
docs/3d-gen/README.md
docs/3d-gen/prompts/01-hadrian-gate.md
docs/3d-gen/prompts/02-hesapci-street.md
docs/3d-gen/prompts/03-kesik-minare.md
docs/3d-gen/prompts/04-hidirlik-tower.md
docs/3d-gen/prompts/05-yivli-minaret.md
docs/3d-gen/prompts/06-old-marina.md
docs/3d-gen/references/hadrian-gate.md
docs/3d-gen/references/hesapci-street.md
docs/3d-gen/references/kesik-minare.md
docs/3d-gen/references/hidirlik-tower.md
docs/3d-gen/references/yivli-minaret.md
docs/3d-gen/references/old-marina.md
scripts/3d-gen/prompt-schema.mjs
scripts/3d-gen/prompt-schema.test.mjs
scripts/3d-gen/validate-prompts.mjs
output/3d-gen/reference-packs/hadrian-gate/ref-01..05.*
output/3d-gen/reference-packs/hesapci-street/ref-01..05.*
output/3d-gen/reference-packs/kesik-minare/ref-01..05.*
output/3d-gen/reference-packs/hidirlik-tower/ref-01..05.*
output/3d-gen/reference-packs/yivli-minaret/ref-01..05.*
output/3d-gen/reference-packs/old-marina/ref-01..05.*
```

`docs/3d-gen/README.md` explains attachment order and approval gates. Prompt files contain only paste-ready generator instructions. Reference manifests record provenance, license, viewpoint, current-condition status, and local attachment filename. The validator owns structural checks; semantic accuracy remains tied to the Story Bible and manual review.

---

### Task 1: Prompt schema validator

**Files:**
- Create: `scripts/3d-gen/prompt-schema.mjs`
- Create: `scripts/3d-gen/prompt-schema.test.mjs`
- Create: `scripts/3d-gen/validate-prompts.mjs`

**Interfaces:**
- Produces: `ASSET_SPECS`, `REQUIRED_HEADINGS`, and `validatePrompt(text, fileName)` from `prompt-schema.mjs`.
- Produces: CLI command `node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/01-hadrian-gate.md` with exit code `0` on success and `1` on failure; the command also accepts additional explicit prompt paths.
- Consumed by: every asset task and final package validation.

- [ ] **Step 1: Write the failing validator tests**

Create `scripts/3d-gen/prompt-schema.test.mjs`:

```js
import test from "node:test";
import assert from "node:assert/strict";
import { ASSET_SPECS, REQUIRED_HEADINGS, validatePrompt } from "./prompt-schema.mjs";

function validPrompt(fileName) {
  const spec = ASSET_SPECS[fileName];
  const sections = new Map(REQUIRED_HEADINGS.map((heading) => [heading, "Kural metni"]));
  sections.set("ASSET:", `${spec.asset}\n${spec.root}\n${spec.tokens.join("\n")}`);
  sections.set(
    "REFERANSLAR:",
    [1, 2, 3, 4, 5]
      .map((number) => `${number}. ref-0${number}-${spec.id}.jpg`)
      .join("\n"),
  );
  sections.set(
    "ÖLÇÜ:",
    "Durum: VERIFIED\nGenişlik: 1 m\nDerinlik: 1 m\nYükseklik: 1 m\n1 Blender Unit = 1 metre",
  );
  sections.set(
    "EXPORT:",
    'glTF 2.0 binary GLB\nBen "hazır" demeden export alma',
  );
  return REQUIRED_HEADINGS.map((heading) => `${heading}\n${sections.get(heading)}`).join("\n\n");
}

test("accepts a complete Hadrian prompt", () => {
  const errors = validatePrompt(validPrompt("01-hadrian-gate.md"), "01-hadrian-gate.md");
  assert.deepEqual(errors, []);
});

test("rejects an unresolved template marker", () => {
  const text = `${validPrompt("01-hadrian-gate.md")}\n[attached current reference]`;
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /template marker/i);
});

test("rejects a missing story node", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("hotspot_triple_arches", "");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /hotspot_triple_arches/);
});

test("rejects sections in the wrong order", () => {
  const text = validPrompt("01-hadrian-gate.md")
    .replace("ASSET:", "TEMP:")
    .replace("REFERANSLAR:", "ASSET:")
    .replace("TEMP:", "REFERANSLAR:");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /section order/i);
});
```

- [ ] **Step 2: Run tests and verify the module is missing**

Run:

```bash
node --test scripts/3d-gen/prompt-schema.test.mjs
```

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `prompt-schema.mjs`.

- [ ] **Step 3: Implement the prompt schema and validator**

Create `scripts/3d-gen/prompt-schema.mjs`:

```js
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
```

Create `scripts/3d-gen/validate-prompts.mjs`:

```js
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { validatePrompt } from "./prompt-schema.mjs";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/01-hadrian-gate.md");
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const errors = validatePrompt(readFileSync(file, "utf8"), basename(file));
  if (errors.length) {
    failed = true;
    console.error(`FAIL ${file}`);
    for (const error of errors) console.error(`  - ${error}`);
  } else {
    console.log(`PASS ${file}`);
  }
}
process.exit(failed ? 1 : 0);
```

- [ ] **Step 4: Run validator tests**

Run:

```bash
node --test scripts/3d-gen/prompt-schema.test.mjs
```

Expected: four tests PASS, zero failures.

- [ ] **Step 5: Commit the validator**

```bash
git add scripts/3d-gen/prompt-schema.mjs scripts/3d-gen/prompt-schema.test.mjs scripts/3d-gen/validate-prompts.mjs
git commit -m "test: validate 3D Gen prompt structure"
```

---

### Task 2: Hadrian's Gate reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/hadrian-gate.md`
- Create: `docs/3d-gen/prompts/01-hadrian-gate.md`
- Create locally: `output/3d-gen/reference-packs/hadrian-gate/ref-01-hadrian-front.*` through `ref-05-hadrian-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.1, 11, and 12.1.
- Produces: five licensed current references and a validated prompt for `hadrian-gate.glb`.

- [ ] **Step 1: Curate the five references**

Use these exact searches and primary pages:

```text
site:commons.wikimedia.org Hadrian's Gate Antalya front
site:commons.wikimedia.org Hadrian's Gate Antalya side columns
https://antalya.ktb.gov.tr/TR-68229/hadrianus-kapisi.html
https://www.antalya.bel.tr/tr/kaleici
https://kaleicioldtown.com/Uploads/turkishMap.pdf
```

Select: full front/silhouette, front columns/ornament, side passage depth, stone close-up, and current open-passage state. Record local filename, original URL, author, license, image date when available, viewpoint, and current-state note in the manifest. Reject conflicting restoration states and any image without reusable licensing or user ownership.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-hadrian-front`, `ref-02-hadrian-front-detail`, `ref-03-hadrian-side-depth`, `ref-04-hadrian-material`, and `ref-05-hadrian-current-state`.

Use these fixed values:

```text
Asset: hadrian-gate.glb — all-route hero threshold
Dimension status: REFERENCE_CALIBRATED
Height anchor: approximately 8 m
Preserve: three arches, front/back column rhythm, passage depth, two towers, upper stone mass
Root: hadrian_gate_root
Static: yes; no doors or gate leaves
Materials: stone #C8AC7E M0 R0.72-0.88; crevice #6F6255 M0 R0.85
Budget: 150k triangles, 2K atlas, six materials maximum
```

Include every mesh, hotspot, and focus node from Story Bible Section 6.1, not only the validator's minimum tokens.

- [ ] **Step 3: Validate the prompt**

Run:

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/01-hadrian-gate.md
```

Expected: `PASS docs/3d-gen/prompts/01-hadrian-gate.md`.

- [ ] **Step 4: Commit the Hadrian package metadata**

```bash
git add docs/3d-gen/references/hadrian-gate.md docs/3d-gen/prompts/01-hadrian-gate.md
git commit -m "docs: add Hadrian 3D Gen prompt"
```

---

### Task 3: Hesapçı Street reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/hesapci-street.md`
- Create: `docs/3d-gen/prompts/02-hesapci-street.md`
- Create locally: `output/3d-gen/reference-packs/hesapci-street/ref-01-hesapci-front.*` through `ref-05-hesapci-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.2, 11, and 12.2.
- Produces: five licensed current references and a validated prompt for `hesapci-street.glb`.

- [ ] **Step 1: Curate the five references**

Run the exact image searches:

```text
site:commons.wikimedia.org Kaleiçi Antalya Hesapçı Sokak
site:commons.wikimedia.org Kaleiçi Antalya old houses street
site:antalya.bel.tr Kaleiçi Hesapçı Sokak
```

Select: street leading-line hero, facade/window detail, side-depth profile, stone/timber/tile material sheet, and current unobstructed daytime condition. The street hero and side-depth images must show a compatible house vocabulary.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-hesapci-front`, `ref-02-hesapci-facade-detail`, `ref-03-hesapci-side-depth`, `ref-04-hesapci-material`, and `ref-05-hesapci-current-state`.

```text
Asset: hesapci-street.glb — shared atmosphere vignette
Dimension status: VIGNETTE_TARGET
Envelope: 24 m width, 18 m depth, 12 m maximum height
Preserve: curved walking line, two/three-house rhythm, warm masonry, projecting upper floors, terracotta roofs
Root: hesapci_street_root
Static: yes; no P0 door or shutter motion
Materials: paving #9A8873 R0.9; warm plaster #C8AC7E R0.8; timber #5A3C2A R0.78; roof #A9573F R0.82
Budget: 60k triangles, 1K atlas, four materials maximum
```

Include all Section 6.2 mesh, hotspot, and focus nodes. Keep window material opaque and dark; no alpha glass.

- [ ] **Step 3: Validate and commit**

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/02-hesapci-street.md
git add docs/3d-gen/references/hesapci-street.md docs/3d-gen/prompts/02-hesapci-street.md
git commit -m "docs: add Hesapci Street 3D Gen prompt"
```

Expected validator output: one PASS line.

---

### Task 4: Kesik Minare reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/kesik-minare.md`
- Create: `docs/3d-gen/prompts/03-kesik-minare.md`
- Create locally: `output/3d-gen/reference-packs/kesik-minare/ref-01-kesik-front.*` through `ref-05-kesik-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.3, 11, and 12.3.
- Produces: a post-restoration-only reference set and validated prompt for `kesik-minare.glb`.

- [ ] **Step 1: Curate a single-state reference pack**

Use:

```text
site:commons.wikimedia.org Kesik Minare Antalya current
site:antalya.ktb.gov.tr Şehzade Korkut Camii restoration current
site:avesis.akdeniz.edu.tr Kesik Minare Antalya current restoration
```

Select: current full exterior, current arched opening detail, current three-quarter/minaret profile, current masonry close-up, and current roof/minaret state. Add `condition: post-restoration` to all five manifest entries. Reject every pack that mixes the truncated historic minaret with the restored current cap.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-kesik-front`, `ref-02-kesik-arches`, `ref-03-kesik-side-depth`, `ref-04-kesik-material`, and `ref-05-kesik-current-state`.

```text
Asset: kesik-minare.glb — multi-period history landmark
Dimension status: REFERENCE_CALIBRATED
Export gate: numeric width/depth/height bounding box required after approved blockout
Preserve: current silhouette, minaret/main-mass relationship, arched openings, masonry transitions, courtyard edge
Root: kesik_minare_root
Static: yes; no historic-state morph, door animation, or worship animation
Materials: limestone #BFA57D M0 R0.82; aged stone #786A5B M0 R0.9
Budget: 80k triangles, 1K default/2K only after legibility review, four materials maximum
```

Include every Section 6.3 node and state explicitly that pre-restoration and post-restoration forms must not be combined.

- [ ] **Step 3: Validate and commit**

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/03-kesik-minare.md
git add docs/3d-gen/references/kesik-minare.md docs/3d-gen/prompts/03-kesik-minare.md
git commit -m "docs: add Kesik Minare 3D Gen prompt"
```

Expected validator output: one PASS line.

---

### Task 5: Hıdırlık Tower reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/hidirlik-tower.md`
- Create: `docs/3d-gen/prompts/04-hidirlik-tower.md`
- Create locally: `output/3d-gen/reference-packs/hidirlik-tower/ref-01-hidirlik-front.*` through `ref-05-hidirlik-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.4, 11, and 12.4.
- Produces: five licensed current references and a validated prompt for `hidirlik-tower.glb`.

- [ ] **Step 1: Curate the references**

Use:

```text
site:commons.wikimedia.org Hıdırlık Tower Antalya exterior
site:commons.wikimedia.org Hıdırlık Kulesi entrance
https://avesis.akdeniz.edu.tr/yonetilen-tez/92bee2f0-71b2-4b2b-898d-cf84c6c23d01/hidirlik-kulesi-antalyada-bir-anit-mezar-arkeolojisi-rolove-restitusyon-restorasyon-projeleri
```

Select: sea-facing hero, entrance/fasces detail, square-to-circular side profile, weathered stone close-up, and current exterior/archaeological context.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-hidirlik-front`, `ref-02-hidirlik-entrance`, `ref-03-hidirlik-side-depth`, `ref-04-hidirlik-material`, and `ref-05-hidirlik-current-state`.

```text
Asset: hidirlik-tower.glb — Quick finale and Photo golden-hour landmark
Dimension status: VERIFIED plan anchors + REFERENCE_CALIBRATED height
Verified anchors: podium 17.20 x 17.30 m; drum diameter 7.95 m
Preserve: square podium, centered circular drum, entrance orientation, fasces zone, compact silhouette
Root: hidirlik_tower_root
Static: yes; no opening door, rotating tower, or invented lighthouse mechanism
Materials: limestone #A98F6D M0 R0.88; joints #62564A M0 R0.95
Budget: 80k triangles, 1K material set with optional 2K normal, four materials maximum
```

Include every Section 6.4 node. State that overall height is recorded numerically at the blockout gate before export.

- [ ] **Step 3: Validate and commit**

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/04-hidirlik-tower.md
git add docs/3d-gen/references/hidirlik-tower.md docs/3d-gen/prompts/04-hidirlik-tower.md
git commit -m "docs: add Hidirlik Tower 3D Gen prompt"
```

Expected validator output: one PASS line.

---

### Task 6: Yivli Minaret reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/yivli-minaret.md`
- Create: `docs/3d-gen/prompts/05-yivli-minaret.md`
- Create locally: `output/3d-gen/reference-packs/yivli-minaret/ref-01-yivli-front.*` through `ref-05-yivli-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.5, 11, and 12.5.
- Produces: five licensed current references and a validated prompt for `yivli-minaret.glb`.

- [ ] **Step 1: Curate the references**

Use:

```text
site:commons.wikimedia.org Category Yivli Minare Mosque
site:commons.wikimedia.org Yivli Minaret Antalya fluted shaft
https://www.antalya.bel.tr/tr/kaleici
```

Select: full-height hero, fluted shaft close-up, base/side transition, brick/turquoise material close-up, and current balcony/cap state.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-yivli-front`, `ref-02-yivli-flutes`, `ref-03-yivli-side-depth`, `ref-04-yivli-material`, and `ref-05-yivli-current-state`.

```text
Asset: yivli-minaret.glb — History route Seljuk finale
Dimension status: VERIFIED height + REFERENCE_CALIBRATED base
Verified height anchor: 38 m
Preserve: slender silhouette, reference-accurate flute rhythm, square base transition, restrained tile placement, balcony/cap proportions
Root: yivli_minaret_root
Static: yes; no stair interior or moving parts
Materials: brick #A9573F M0 R0.78; base #9B866B M0 R0.86; tile #2E8B8B M0 R0.48
Budget: 80k triangles, 2K vertical atlas, four materials maximum
```

Include every Section 6.5 node. Flutes are geometry; individual bricks are normal/roughness detail.

- [ ] **Step 3: Validate and commit**

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/05-yivli-minaret.md
git add docs/3d-gen/references/yivli-minaret.md docs/3d-gen/prompts/05-yivli-minaret.md
git commit -m "docs: add Yivli Minaret 3D Gen prompt"
```

Expected validator output: one PASS line.

---

### Task 7: Old Marina reference pack and final prompt

**Files:**
- Create: `docs/3d-gen/references/old-marina.md`
- Create: `docs/3d-gen/prompts/06-old-marina.md`
- Create locally: `output/3d-gen/reference-packs/old-marina/ref-01-marina-front.*` through `ref-05-marina-current-state.*`

**Interfaces:**
- Consumes: Story Bible Sections 6.6, 11, and 12.6.
- Produces: five licensed current references and a validated prompt for `old-marina.glb`.

- [ ] **Step 1: Curate the references**

Use:

```text
site:commons.wikimedia.org Antalya Old Harbour marina
site:commons.wikimedia.org Kaleiçi marina breakwater
https://antalya.ktb.gov.tr/TR-67575/kaleici.html
https://kaleicioldtown.com/Uploads/turkishMap.pdf
```

Select: elevated basin hero, breakwater detail, basin/cliff side depth, water/wall/small-boat material sheet, and current open-marina state. Exclude luxury-superyacht imagery that changes the intended scale.

- [ ] **Step 2: Write the prompt with exact production values**

Use attachment names `ref-01-marina-front`, `ref-02-marina-breakwater`, `ref-03-marina-side-depth`, `ref-04-marina-material`, and `ref-05-marina-current-state`.

```text
Asset: old-marina.glb — Photo and Sunset living-harbor finale
Dimension status: VIGNETTE_TARGET
Envelope: 36 m width, 30 m depth, 10 m maximum built height
Preserve: semicircular basin, two-sided entrance, breakwater lines, wall/water relationship, small-boat character
Root: old_marina_root
Runtime only: Three.js local Y bob, X pitch, Z roll through boat pivots; no GLB keyframes
Proxy: mat_water_proxy replaced by app material
Materials: water #176B87 M0 R0.35 opaque; wall #A98F6D R0.88; wood #6A4934 R0.75; boat accent #D8D1C2 R0.7
Budget: 60k triangles, 1K atlas, four materials maximum
```

Include every Section 6.6 node. Masts stay under their boat; no reconstructed chain, entrance tower, or wave geometry.

- [ ] **Step 3: Validate and commit**

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/06-old-marina.md
git add docs/3d-gen/references/old-marina.md docs/3d-gen/prompts/06-old-marina.md
git commit -m "docs: add Old Marina 3D Gen prompt"
```

Expected validator output: one PASS line.

---

### Task 8: Package index, full validation, and handoff

**Files:**
- Create: `docs/3d-gen/README.md`
- Modify only if validation reveals a defect: the six prompt or reference manifest files.

**Interfaces:**
- Consumes: all six validated prompt/reference pairs and local reference packs.
- Produces: a single user-facing workflow for attaching images, pasting prompts, approving blockouts, and exporting GLBs.

- [ ] **Step 1: Write the package README**

The README must state this exact order:

```text
1. Open one asset prompt.
2. Attach reference files 01 through 05 in numeric order.
3. Paste the complete prompt without editing node names.
4. Approve reference lock only after all images show the same current state.
5. Approve measured blockout and record the numeric bounding box.
6. Approve modular meshes, hotspots, focus nodes, and pivots.
7. Approve materials under neutral lighting.
8. Say “hazır” and request GLB export.
9. Run glTF validation and inspect in React Three Fiber.
```

Also list all six prompt paths, all six reference manifest paths, the asset production order (Hadrian, Hıdırlık, Yivli, Kesik, Hesapçı, Marina), and the validator command.

- [ ] **Step 2: Run automated tests**

```bash
node --test scripts/3d-gen/prompt-schema.test.mjs
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/*.md
```

Expected: four unit tests PASS and six prompt PASS lines.

- [ ] **Step 3: Run content hygiene checks**

```bash
rg -n "TBD|TODO|FIXME" docs/3d-gen
rg -n "ANIM_DOOR|ANIM_WHEEL|SLOT_LED|\.001" docs/3d-gen scripts/3d-gen
git diff --check
```

Expected: both `rg` commands print no matches; `git diff --check` prints no output. The unresolved-marker scan intentionally targets generated documentation only because the validator source contains the marker vocabulary it detects.

- [ ] **Step 4: Perform the semantic cross-check**

Confirm manually:

- Hadrian includes every Section 6.1 mesh/hotspot/focus node.
- Hesapçı includes every Section 6.2 mesh/hotspot/focus node.
- Kesik Minare includes every Section 6.3 node and one restoration state only.
- Hıdırlık includes every Section 6.4 node and the verified plan anchors.
- Yivli includes every Section 6.5 node and the 38 m anchor.
- Marina includes every Section 6.6 node, both boat pivots, and runtime-only motion.
- All manifests contain five reusable reference entries with source and license.
- All local reference packs contain exactly five files in numeric order.

- [ ] **Step 5: Commit the final package index**

```bash
git add docs/3d-gen/README.md
git commit -m "docs: finalize 3D Gen prompt package"
```

- [ ] **Step 6: Final repository verification**

```bash
git status --short
git log --oneline -9
```

Expected: clean status and commits for validator, six prompt packages, and final index.
