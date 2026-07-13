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

test("rejects a sixth attachment slot", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "5. ref-05-hadrian.jpg",
    "5. ref-05-hadrian.jpg\n6. ref-06-hadrian.jpg",
  );
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects a duplicate attachment slot", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "1. ref-01-hadrian.jpg",
    "1. ref-01-hadrian.jpg\n1. ref-01-hadrian-detail.jpg",
  );
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects attachment slots out of order", () => {
  const text = validPrompt("01-hadrian-gate.md")
    .replace("1. ref-01-hadrian.jpg", "TEMP-REFERENCE")
    .replace("2. ref-02-hadrian.jpg", "1. ref-01-hadrian.jpg")
    .replace("TEMP-REFERENCE", "2. ref-02-hadrian.jpg");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects an incomplete attachment filename", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("1. ref-01-hadrian.jpg", "1. ref-01-");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects an unnumbered sixth attachment filename", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "5. ref-05-hadrian.jpg",
    "5. ref-05-hadrian.jpg\nref-06-hadrian.jpg",
  );
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects a zero-padded attachment line number", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("1. ref-01-hadrian.jpg", "01. ref-01-hadrian.jpg");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /attachment reference/i);
});

test("rejects a heading embedded in other line text", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("ASSET:", "PREFACE ASSET:");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /missing section: ASSET:/i);
});

test("rejects a duplicate standalone heading", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "hadrian_gate_root",
    "hadrian_gate_root\nASSET:",
  );
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /duplicate section: ASSET:/i);
});

test("requires the exact asset filename", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("hadrian-gate.glb", "hadrian-gate.glb.bak");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /missing asset name: hadrian-gate\.glb/i);
});

test("requires the exact root node identifier", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("hadrian_gate_root", "hadrian_gate_root_copy");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /missing root node: hadrian_gate_root/i);
});

test("requires the exact story node identifier", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "hotspot_triple_arches",
    "hotspot_triple_arches_copy",
  );
  assert.match(
    validatePrompt(text, "01-hadrian-gate.md").join("\n"),
    /missing required token: hotspot_triple_arches/i,
  );
});

test("rejects a Blender numeric node suffix", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "hotspot_triple_arches",
    "hotspot_triple_arches.001",
  );
  assert.match(
    validatePrompt(text, "01-hadrian-gate.md").join("\n"),
    /invalid node identifier: hotspot_triple_arches\.001/i,
  );
});

test("rejects a nonnumeric dot suffix on a required node", () => {
  const text = validPrompt("01-hadrian-gate.md").replace(
    "hotspot_triple_arches",
    "hotspot_triple_arches.bak",
  );
  assert.match(
    validatePrompt(text, "01-hadrian-gate.md").join("\n"),
    /invalid node identifier: hotspot_triple_arches\.bak/i,
  );
});

test("rejects a non-ASCII node identifier", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("mesh_arch_left", "mesh_arch_left\nmesh_kapı");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /invalid node identifier: mesh_kapı/i);
});

test("rejects a kebab-case node identifier", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("mesh_arch_left", "mesh_arch_left\nmesh_arch-right");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /invalid node identifier: mesh_arch-right/i);
});

test("rejects an uppercase node identifier", () => {
  const text = validPrompt("01-hadrian-gate.md").replace("mesh_arch_left", "mesh_arch_left\nMesh_Arch_Right");
  assert.match(validatePrompt(text, "01-hadrian-gate.md").join("\n"), /Invalid node identifier: Mesh_Arch_Right/);
});
