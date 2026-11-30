import { readFileSync } from "node:fs";

const file = new URL("../palette/carrots.json", import.meta.url);

/**
 * Load the palette and resolve every role to a hex colour.
 * Templates only read `variant.roles`, never raw colour names.
 */
export function loadPalette() {
  const palette = JSON.parse(readFileSync(file, "utf8"));
  const variants = Object.entries(palette.variants).map(([id, v]) => {
    const roles = {};
    for (const [role, colour] of Object.entries(v.roles)) {
      if (!(colour in v.colours)) {
        throw new Error(`${v.name}: role "${role}" points at unknown colour "${colour}"`);
      }
      roles[role] = v.colours[colour];
    }
    return { id, name: v.name, appearance: v.appearance, colours: v.colours, derived: v.derived ?? [], roles };
  });
  return { name: palette.name, author: palette.author, variants };
}
