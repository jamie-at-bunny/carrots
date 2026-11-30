import { alpha, contrast } from "./colour.mjs";

export const output = "preview/index.html";

// A hand-marked snippet: [role, text] pairs. Good enough to judge the palette
// before loading the theme into an editor.
const code = [
  [["comment", "// Purge a pull zone, then report how long it took."]],
  [["keyword", "import"], ["punctuation", " { "], ["variable", "BunnyClient"], ["punctuation", " } "], ["keyword", "from"], ["string", ' "@bunny.net/sdk"'], ["punctuation", ";"]],
  [],
  [["keyword", "type"], ["type", " PurgeResult"], ["punctuation", " = { "], ["variable", "zone"], ["punctuation", ": "], ["type", "string"], ["punctuation", "; "], ["variable", "ms"], ["punctuation", ": "], ["type", "number"], ["punctuation", " };"]],
  [],
  [["keyword", "export async function"], ["function", " purge"], ["punctuation", "("], ["parameter", "zoneId"], ["punctuation", ": "], ["type", "number"], ["punctuation", "): "], ["type", "Promise"], ["punctuation", "<"], ["type", "PurgeResult"], ["punctuation", "> {"]],
  [["keyword", "  const"], ["variable", " client"], ["punctuation", " = "], ["keyword", "new"], ["type", " BunnyClient"], ["punctuation", "("], ["variable", "process.env."], ["constant", "BUNNY_API_KEY"], ["punctuation", ");"]],
  [["keyword", "  const"], ["variable", " started"], ["punctuation", " = "], ["variable", "performance."], ["function", "now"], ["punctuation", "();"]],
  [["keyword", "  await"], ["variable", " client.pullZones."], ["function", "purge"], ["punctuation", "("], ["variable", "zoneId"], ["punctuation", ", { "], ["variable", "retries"], ["punctuation", ": "], ["constant", "3"], ["punctuation", ", "], ["variable", "tag"], ["punctuation", ": "], ["string", "`release-${"], ["variable", "Date"], ["punctuation", "."], ["function", "now"], ["punctuation", "()"], ["string", "}`"], ["punctuation", " });"]],
  [["keyword", "  return"], ["punctuation", " { "], ["variable", "zone"], ["punctuation", ": "], ["function", "String"], ["punctuation", "("], ["variable", "zoneId"], ["punctuation", "), "], ["variable", "ms"], ["punctuation", ": "], ["variable", "performance."], ["function", "now"], ["punctuation", "() - "], ["variable", "started"], ["punctuation", " };"]],
  [["punctuation", "}"]],
  [],
  [["keyword", "const"], ["variable", " Banner"], ["punctuation", " = () => <"], ["tag", "h1"], ["parameter", " className"], ["punctuation", "="], ["string", '"hop"'], ["punctuation", ">"], ["variable", "Hello, bunny"], ["punctuation", "</"], ["tag", "h1"], ["punctuation", ">;"]],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Gutter markers for the mock editor: line number -> version control role.
const gutter = { 6: "success", 9: "warning", 10: "warning" };
const activeLine = 8;
const selected = { line: 9, role: "function", text: "purge" };

// A short terminal transcript: [ansi colour, text] pairs.
const terminal = [
  [["ansi-green", "➜ "], ["ansi-cyan", "carrots "], ["ansi-blue", "git:("], ["ansi-red", "main"], ["ansi-blue", ") "], ["fg", "npm run check"]],
  [["ansi-green", "  pass  "], ["fg", "foreground on background 12.16:1"]],
  [["ansi-yellow", "  warn  "], ["fg", "zone 4821 purge took 912ms"]],
  [["ansi-red", "  FAIL  "], ["fg", "edge rule "], ["ansi-magenta", "hop-redirect"], ["fg", " not found"]],
];

export function render(palette) {
  const sections = palette.variants.map((v) => {
    const c = v.roles;
    const lines = code
      .map((line, i) => {
        const n = i + 1;
        const tokens = line
          .map(([role, text]) => {
            const style = `color:${c[role]}${role === "comment" ? ";font-style:italic" : ""}`;
            if (n === selected.line && role === selected.role && text === selected.text) {
              return `<span style="${style};background:${alpha(c.accent, 0.25)}">${esc(text)}</span><i class="cursor" style="background:${c.accent}"></i>`;
            }
            return `<span style="${style}">${esc(text)}</span>`;
          })
          .join("");
        const marker = gutter[n] ? `<i class="vc" style="background:${c[gutter[n]]}"></i>` : `<i class="vc"></i>`;
        const active = n === activeLine;
        const bg = active ? ` style="background:${alpha(c.elevated, 0.6)}"` : "";
        return `<div${bg}><span class="ln" style="color:${active ? c.foreground : c.dim}">${String(n).padStart(2, " ")}</span>${marker}${tokens}</div>`;
      })
      .join("");
    const term = terminal
      .map((line) => `<div>${line.map(([role, text]) => `<span style="color:${role === "fg" ? c.foreground : c[role]}">${esc(text)}</span>`).join("")}</div>`)
      .join("");
    const swatches = Object.entries(v.colours)
      .map(([name, hex]) => {
        const ratio = contrast(hex, c.background).toFixed(1);
        const tag = v.derived.includes(name) ? " · derived" : "";
        return `<li><i style="background:${hex}"></i><b>${name}</b><code>${hex}</code><small>${ratio}:1${tag}</small></li>`;
      })
      .join("\n");
    return `<section style="background:${c.sunken};color:${c.foreground}">
<h2>${v.name}</h2>
<div class="window" style="border-color:${c.border}">
<nav style="background:${c.sunken};border-color:${c.border}">
<span class="tab active" style="background:${c.background};border-top-color:${c.accent}">purge.ts</span><span class="tab" style="color:${c.muted}">cache.ts</span><span class="tab" style="color:${c.muted}">README.md <em style="color:${c.warning}">●</em></span>
</nav>
<pre style="background:${c.background}">${lines}</pre>
<pre class="term" style="background:${c.sunken};border-color:${c.border}">${term}</pre>
<footer style="background:${c.sunken};border-color:${c.border};color:${c.muted}">
<span><b style="color:${c.accent}">⎇</b> main</span><span style="color:${c.error}">✕ 1</span><span style="color:${c.warning}">⚠ 2</span><span class="right">Ln 9, Col 28</span><span>TypeScript</span>
</footer>
</div>
<ul style="color:${c.muted}">${swatches}</ul>
</section>`;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${palette.name} preview</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  section { padding: 32px; }
  h2 { margin: 0 0 16px; font-size: 18px; }
  .window { margin: 0 0 24px; border: 1px solid; border-radius: 8px; overflow: hidden; }
  nav { display: flex; border-bottom: 1px solid; font-size: 13px; }
  .tab { padding: 8px 16px; border-top: 2px solid transparent; }
  .tab em { font-style: normal; font-size: 10px; margin-left: 4px; }
  pre { margin: 0; padding: 16px 0; overflow-x: auto; font: 14px/1.6 ui-monospace, "SF Mono", Menlo, Consolas, monospace; }
  pre div { min-height: 1.6em; padding-right: 20px; }
  pre.term { padding: 12px 20px; border-top: 1px solid; font-size: 13px; }
  .ln { display: inline-block; width: 2ch; margin: 0 1ch 0 2ch; user-select: none; }
  .vc { display: inline-block; width: 3px; height: 1.6em; margin-right: 2ch; vertical-align: top; }
  .cursor { display: inline-block; width: 2px; height: 1.2em; vertical-align: text-bottom; }
  footer { display: flex; gap: 16px; padding: 6px 16px; border-top: 1px solid; font-size: 12px; }
  footer .right { margin-left: auto; }
  ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; font-size: 13px; }
  li { display: grid; grid-template-columns: 36px 1fr; column-gap: 10px; align-items: center; }
  li i { grid-row: span 3; width: 36px; height: 36px; border-radius: 6px; border: 1px solid #ffffff22; }
  li code, li small { opacity: 0.85; }
</style>
</head>
<body>
${sections.join("\n")}
</body>
</html>
`;
}
