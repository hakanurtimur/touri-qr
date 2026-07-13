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
