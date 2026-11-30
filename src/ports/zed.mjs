import { alpha, mix } from "../colour.mjs";

export const output = "ports/zed/themes/carrots.json";

/** Build the Zed theme family from the resolved palette. */
export function render(palette) {
  const family = {
    $schema: "https://zed.dev/schema/themes/v0.2.0.json",
    name: palette.name,
    author: palette.author,
    themes: palette.variants.map(theme),
  };
  return JSON.stringify(family, null, 2) + "\n";
}

function theme({ name, appearance, roles: c }) {
  const hover = mix(c.elevated, c.border, 0.4);
  const status = (colour) => ({ fg: colour, bg: alpha(colour, 0.12), border: alpha(colour, 0.4) });
  const statuses = {
    conflict: c.constant,
    created: c.success,
    deleted: c.error,
    error: c.error,
    hidden: c.dim,
    hint: c.comment,
    ignored: c.dim,
    info: c.info,
    modified: c.warning,
    predictive: c.dim,
    renamed: c.info,
    success: c.success,
    unreachable: c.muted,
    warning: c.warning,
  };

  const style = {
    border: c.border,
    "border.variant": c.elevated,
    "border.focused": c.accent,
    "border.selected": c.border,
    "border.transparent": "#00000000",
    "border.disabled": c.elevated,

    background: c.sunken,
    "surface.background": c.sunken,
    "elevated_surface.background": c.elevated,
    "element.background": c.elevated,
    "element.hover": hover,
    "element.active": c.border,
    "element.selected": c.border,
    "element.disabled": c.elevated,
    "drop_target.background": alpha(c.accent, 0.2),
    "ghost_element.background": "#00000000",
    "ghost_element.hover": alpha(c.border, 0.5),
    "ghost_element.active": c.border,
    "ghost_element.selected": alpha(c.border, 0.8),
    "ghost_element.disabled": "#00000000",

    text: c.foreground,
    "text.muted": c.muted,
    "text.placeholder": c.dim,
    "text.disabled": c.dim,
    "text.accent": c.accent,
    icon: c.foreground,
    "icon.muted": c.muted,
    "icon.disabled": c.dim,
    "icon.placeholder": c.dim,
    "icon.accent": c.accent,

    "status_bar.background": c.sunken,
    "title_bar.background": c.sunken,
    "title_bar.inactive_background": c.sunken,
    "toolbar.background": c.background,
    "tab_bar.background": c.sunken,
    "tab.inactive_background": c.sunken,
    "tab.active_background": c.background,
    "search.match_background": alpha(c.accent, 0.3),
    "search.active_match_background": alpha(c.accent, 0.6),
    "panel.background": c.sunken,
    "panel.focused_border": c.accent,
    "pane.focused_border": c.accent,

    "scrollbar.thumb.background": alpha(c.muted, 0.25),
    "scrollbar.thumb.hover_background": alpha(c.muted, 0.4),
    "scrollbar.thumb.border": "#00000000",
    "scrollbar.track.background": "#00000000",
    "scrollbar.track.border": c.elevated,

    "editor.foreground": c.foreground,
    "editor.background": c.background,
    "editor.gutter.background": c.background,
    "editor.subheader.background": c.sunken,
    "editor.active_line.background": alpha(c.elevated, 0.6),
    "editor.highlighted_line.background": alpha(c.elevated, 0.9),
    "editor.line_number": c.dim,
    "editor.active_line_number": c.foreground,
    "editor.hover_line_number": c.muted,
    "editor.invisible": c.border,
    "editor.wrap_guide": alpha(c.border, 0.5),
    "editor.active_wrap_guide": c.border,
    "editor.document_highlight.read_background": alpha(c.info, 0.15),
    "editor.document_highlight.write_background": alpha(c.info, 0.25),

    "terminal.background": c.sunken,
    "terminal.foreground": c.foreground,
    "terminal.bright_foreground": appearance === "light" ? mix(c.foreground, "#000000", 0.4) : mix(c.foreground, "#FFFFFF", 0.4),
    "terminal.dim_foreground": c.muted,
    ...ansi(c, appearance),

    "link_text.hover": c.info,
    "version_control.added": c.success,
    "version_control.modified": c.warning,
    "version_control.deleted": c.error,
    "version_control.word_added": alpha(c.success, 0.3),
    "version_control.word_deleted": alpha(c.error, 0.3),
    "version_control.conflict_marker.ours": alpha(c.success, 0.15),
    "version_control.conflict_marker.theirs": alpha(c.info, 0.15),

    players: [c.accent, c.info, c.success, c.tag, c["ansi-magenta"], c.type, c.parameter, c.constant].map(
      (colour) => ({ cursor: colour, background: colour, selection: alpha(colour, 0.25) }),
    ),
    syntax: syntax(c),
  };

  for (const [key, colour] of Object.entries(statuses)) {
    const s = status(colour);
    style[key] = s.fg;
    style[`${key}.background`] = s.bg;
    style[`${key}.border`] = s.border;
  }

  return { name, appearance, style };
}

function ansi(c, appearance) {
  const out = {};
  const background = c.sunken;
  // "Bright" means more contrast: lighter on a dark terminal, darker on a light one.
  const brighten = appearance === "light" ? c.foreground : "#FFFFFF";
  for (const name of ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]) {
    const base = c[`ansi-${name}`];
    out[`terminal.ansi.${name}`] = base;
    out[`terminal.ansi.bright_${name}`] = mix(base, brighten, 0.25);
    out[`terminal.ansi.dim_${name}`] = mix(base, background, 0.4);
  }
  // Pure black text is unreadable on a dark terminal, so lift the bright and dim steps.
  if (appearance !== "light") {
    out["terminal.ansi.bright_black"] = c.dim;
    out["terminal.ansi.dim_black"] = c.border;
  }
  return out;
}

function syntax(c) {
  const s = (color, extra = {}) => ({ color, font_style: null, font_weight: null, ...extra });
  const italic = { font_style: "italic" };
  const bold = { font_weight: 700 };
  return {
    attribute: s(c.parameter),
    boolean: s(c.constant),
    comment: s(c.comment, italic),
    "comment.doc": s(c.muted, italic),
    constant: s(c.constant),
    constructor: s(c.type),
    embedded: s(c.foreground),
    emphasis: s(c.foreground, italic),
    "emphasis.strong": s(c.accent, bold),
    enum: s(c.type),
    function: s(c.function),
    hint: s(c.dim),
    keyword: s(c.keyword),
    label: s(c.keyword),
    link_text: s(c.function),
    link_uri: s(c.type),
    namespace: s(c.foreground),
    number: s(c.constant),
    operator: s(c.punctuation),
    predictive: s(c.dim, italic),
    preproc: s(c.keyword),
    primary: s(c.foreground),
    property: s(c.variable),
    punctuation: s(c.punctuation),
    "punctuation.bracket": s(c.punctuation),
    "punctuation.delimiter": s(c.punctuation),
    "punctuation.list_marker": s(c.keyword),
    "punctuation.markup": s(c.keyword),
    "punctuation.special": s(c.keyword),
    selector: s(c.parameter),
    "selector.pseudo": s(c.function),
    string: s(c.string),
    "string.escape": s(c.parameter),
    "string.regex": s(c.constant),
    "string.special": s(c.parameter),
    "string.special.symbol": s(c.constant),
    tag: s(c.tag),
    "text.literal": s(c.string),
    title: s(c.keyword, bold),
    type: s(c.type),
    variable: s(c.variable),
    "variable.parameter": s(c.parameter),
    "variable.special": s(c.constant),
    variant: s(c.type),
    "diff.plus": s(c.success),
    "diff.minus": s(c.error),
  };
}
