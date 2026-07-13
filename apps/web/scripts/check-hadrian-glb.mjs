import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const expectedNodes = [
  "hadrian_gate_root",
  "mesh_arch_center",
  "mesh_arch_left",
  "mesh_arch_right",
  "mesh_columns_back",
  "mesh_columns_front",
  "mesh_gate_body",
  "mesh_stone_path",
  "mesh_tower_left",
  "mesh_tower_right",
  "mesh_upper_structure",
  "hotspot_city_threshold",
  "hotspot_columns",
  "hotspot_towers",
  "hotspot_triple_arches",
  "hotspot_upper_structure",
  "focus_city_threshold",
  "focus_columns",
  "focus_towers",
  "focus_triple_arches",
  "focus_upper_structure",
];

function readGlbJson(filePath) {
  const buffer = readFileSync(filePath);
  assert.equal(buffer.toString("utf8", 0, 4), "glTF", "GLB magic must be glTF");
  assert.equal(buffer.readUInt32LE(4), 2, "GLB version must be 2");
  const totalLength = buffer.readUInt32LE(8);
  assert.equal(totalLength, buffer.length, "GLB header length must match file size");

  let offset = 12;
  while (offset < totalLength) {
    const chunkLength = buffer.readUInt32LE(offset);
    const chunkType = buffer.readUInt32LE(offset + 4);
    if (chunkType === 0x4e4f534a) {
      const jsonText = buffer
        .toString("utf8", offset + 8, offset + 8 + chunkLength)
        .replace(/\u0000+$/, "");
      return JSON.parse(jsonText);
    }
    offset += 8 + chunkLength;
  }
  throw new Error("GLB JSON chunk not found");
}

const assetPath = resolve("public/models/hadrian-gate.glb");
const gltf = readGlbJson(assetPath);
const nodeNames = new Set((gltf.nodes ?? []).map((node) => node.name));

for (const name of expectedNodes) {
  assert(nodeNames.has(name), `Missing required node: ${name}`);
}

assert.equal(gltf.nodes.length, 21, "Expected 21 named nodes");
assert.equal(gltf.meshes.length, 10, "Expected 10 meshes");
assert.equal(gltf.materials.length, 3, "Expected 3 materials");
assert.equal((gltf.animations ?? []).length, 0, "Expected no GLB animations");
assert.equal((gltf.cameras ?? []).length, 0, "Expected no GLB cameras");
console.log("PASS hadrian-gate.glb: 21 nodes, 10 meshes, 3 materials, 0 animations, 0 cameras");
