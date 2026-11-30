// Checks text roles against the editor background (WCAG 2 contrast).
// Code text must reach 4.5:1. Low-emphasis UI text and the accent (cursor, focus
// borders) must reach 3:1, the WCAG minimum for non-text UI.
import { contrast } from "../src/colour.mjs";
import { loadPalette } from "../src/palette.mjs";

const text = ["foreground", "muted", "comment", "keyword", "string", "constant", "function", "type", "parameter", "tag", "punctuation", "variable", "error", "warning", "success", "info"];
const lowEmphasis = ["dim", "accent"];
const surfaces = ["background", "sunken"];

let failures = 0;
for (const variant of loadPalette().variants) {
  console.log(`\n${variant.name}`);
  for (const [roles, minimum] of [[text, 4.5], [lowEmphasis, 3]]) {
    for (const role of roles) {
      for (const surface of surfaces) {
        const ratio = contrast(variant.roles[role], variant.roles[surface]);
        const ok = ratio >= minimum;
        if (!ok) failures++;
        console.log(`  ${ok ? "pass" : "FAIL"}  ${role.padEnd(12)} on ${surface.padEnd(10)} ${ratio.toFixed(2)}:1 (min ${minimum})`);
      }
    }
  }
}

if (failures) {
  console.error(`\n${failures} contrast check(s) failed.`);
  process.exit(1);
}
