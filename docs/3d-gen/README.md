# Kaleiçi 3D Gen production package

This package turns the six approved Kaleiçi reference locks into mobile-ready glTF 2.0 GLBs. Work through the assets in the production order below, use each prompt and manifest as a pair, and do not rename any required mesh, hotspot, focus, or pivot node.

## Exact production workflow

1. Open one asset prompt.
2. Attach reference files 01 through 05 in numeric order.
3. Paste the complete prompt without editing node names.
4. Approve reference lock only after all images show the same current state.
5. Approve measured blockout and record the numeric bounding box.
6. Approve modular meshes, hotspots, focus nodes, and pivots.
7. Approve materials under neutral lighting.
8. Say “hazır” and request GLB export.
9. Run glTF validation and inspect in React Three Fiber.

## Production order and package files

1. Hadrian's Gate
   - Prompt: `docs/3d-gen/prompts/01-hadrian-gate.md`
   - Reference manifest: `docs/3d-gen/references/hadrian-gate.md`
2. Hıdırlık Tower
   - Prompt: `docs/3d-gen/prompts/04-hidirlik-tower.md`
   - Reference manifest: `docs/3d-gen/references/hidirlik-tower.md`
3. Yivli Minaret
   - Prompt: `docs/3d-gen/prompts/05-yivli-minaret.md`
   - Reference manifest: `docs/3d-gen/references/yivli-minaret.md`
4. Kesik Minare
   - Prompt: `docs/3d-gen/prompts/03-kesik-minare.md`
   - Reference manifest: `docs/3d-gen/references/kesik-minare.md`
5. Hesapçı Street
   - Prompt: `docs/3d-gen/prompts/02-hesapci-street.md`
   - Reference manifest: `docs/3d-gen/references/hesapci-street.md`
6. Old Marina
   - Prompt: `docs/3d-gen/prompts/06-old-marina.md`
   - Reference manifest: `docs/3d-gen/references/old-marina.md`

## Approval gates

Treat every workflow approval as a hard stop. At the reference-lock gate, confirm that all five attachments belong to the compatible current state defined by the manifest. At the measured-blockout gate, record the three numeric bounding-box dimensions and preserve any asset-specific verified anchors. At the modular-geometry gate, verify every required mesh and Empty transform, including both Old Marina boat pivots. At the material gate, judge PBR color, roughness, normal detail, and transparency only under neutral lighting. Export only after the operator says “hazır”; then validate the delivered GLB and inspect its scale, hierarchy, materials, hotspots, focus targets, pivots, and runtime behavior in React Three Fiber.

## Validation

Run the package validator from the repository root:

```bash
node scripts/3d-gen/validate-prompts.mjs docs/3d-gen/prompts/*.md
```

The validator checks the committed prompt contract. It does not validate the generated GLB itself; run a glTF validator on every exported asset before the React Three Fiber inspection.

## Local reference binaries and attribution

The five image attachments for each asset live under `output/3d-gen/reference-packs/<asset>/`. These 30 binaries are local production inputs, are intentionally ignored by Git, and are not recoverable from this committed documentation package. Keep the local packs with the operator handoff and attach each pack's files `01` through `05` in numeric order. The committed files under `docs/3d-gen/references/` are provenance manifests, not substitutes for the image binaries.

Before using or publishing generated work, follow the exact source and license terms in the corresponding manifest. Preserve creator attribution and provenance, link the source description and license, indicate modifications where required, and honor every share-alike obligation. CC0 entries should still retain their recorded provenance in the production record.
