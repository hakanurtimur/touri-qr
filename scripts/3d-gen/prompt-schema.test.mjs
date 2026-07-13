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
