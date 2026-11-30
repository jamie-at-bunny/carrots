// Generates every port from palette/carrots.json.
// Usage: node scripts/build.mjs          write the files
//        node scripts/build.mjs --check  fail if any generated file is out of date
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPalette } from "../src/palette.mjs";
import * as zed from "../src/ports/zed.mjs";
import * as preview from "../src/preview.mjs";

// Add a new editor by writing src/ports/<editor>.mjs and listing it here.
const ports = [zed, preview];

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const palette = loadPalette();
let stale = 0;

for (const port of ports) {
  const path = resolve(root, port.output);
  const next = port.render(palette);
  const current = existsSync(path) ? readFileSync(path, "utf8") : null;
  if (current === next) {
    console.log(`unchanged  ${port.output}`);
  } else if (check) {
    console.error(`stale      ${port.output}`);
    stale++;
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, next);
    console.log(`wrote      ${port.output}`);
  }
}

if (stale) {
  console.error("\nGenerated files are out of date. Run `npm run build` and commit the result.");
  process.exit(1);
}
