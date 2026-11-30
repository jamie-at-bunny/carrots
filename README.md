# Carrots

The bunny.net theme for code editors. Navy backgrounds and warm sunset syntax colours, generated for each editor from one palette.

![Carrots Dark in Zed, with Rust and TypeScript side by side and a terminal below](assets/cover.png)

## Install

### Zed

Open `zed: extensions` from the command palette, search for Carrots and click Install. Then choose Carrots Dark or Carrots Light from the theme selector (`cmd-k cmd-t`).

To install it by hand, download `carrots-zed.json` from the [latest release](https://github.com/BunnyWay/carrots/releases/latest) and save it as `~/.config/zed/themes/carrots.json`.

## How it works

`palette/carrots.json` is the source of truth. It has two layers:

- `colours`: the raw palette, such as `navy-900` and `orange`.
- `roles`: what each colour is for, such as `background`, `keyword` and `string`.

Each editor has a template in `src/ports/` that maps roles onto that editor's theme format. Templates only read roles, so changing a colour in the palette updates every port. Generated files are committed so that editor registries can install straight from the repo.

```
palette/carrots.json       the palette and its roles
src/ports/zed.mjs          template for Zed
src/preview.mjs            template for the HTML preview
ports/zed/                 the Zed extension (themes/carrots.json is generated)
preview/index.html         generated swatches and a code sample
samples/                   the same code for screenshots of every port
assets/cover.png           the README cover image
scripts/build.mjs          generates all ports
scripts/contrast.mjs       checks text colours against WCAG contrast minimums
```

## Commands

There are no dependencies. Node 20 or later is enough.

```sh
npm run build      # regenerate every port
npm run check      # fail if generated files are stale or contrast drops too low
npm run dev:zed    # build and copy the theme into ~/.config/zed/themes
```

## Try it in Zed

Run `npm run dev:zed`, then open the theme selector in Zed (`cmd-k cmd-t`) and choose Carrots Dark or Carrots Light. Zed reloads the theme each time you run the command again.

To test it as an extension, run `zed: install dev extension` from the command palette and select `ports/zed`.

## Palette

### Carrots Dark

| Colour | Hex | Used for |
| --- | --- | --- |
| navy-950 | `#06121E` | Panels, terminal, title bar |
| navy-900 | `#091827` | Editor background |
| navy-800 | `#0F2539` | Popovers, active line |
| navy-700 | `#1B3A58` | Borders, selection |
| blue-500 | `#5378A0` | Line numbers, disabled text |
| blue-400 | `#7E9AB8` | Comments, punctuation |
| blue-300 | `#9CB4CC` | Muted text, doc comments |
| blue-200 | `#A9C9E8` | Parameters, attributes |
| blue-100 | `#C3D1DE` | Text, variables |
| orange | `#F78D1E` | Cursor, focus and other UI accents |
| amber | `#FDBB27` | Functions, warnings |
| coral | `#EF875D` | Keywords |
| gem | `#59B0C4` | Strings |
| rose | `#F7889E` | Numbers, constants, tags |
| pink | `#FF3A6E` | Errors |
| leaf | `#8FD16E` | Types, added lines, success, terminal green |
| sky | `#93C5F5` | Info, terminal blue |
| teal | `#7FD1CF` | Terminal cyan |

The backgrounds are bunny.net navy `#032340` blended 60% towards the near-black of Ayu Dark, which keeps a navy tint but gives the syntax colours more depth. Carrots Dark draws its other colours from two bunny.net sources. Orange and amber are stops from the logo gradient. The blues, coral and gem are sampled from the bunny.net mascot: its steel plating for text and comments, its ear for keywords and its cyan gems for strings. Pink is the site's `#FF2A64` lifted slightly so errors stay readable on the editor background. The colours listed under `derived` in the palette were added: rose for constants, leaf (the green of a carrot top) for types and success, and sky and teal, which are only used for status and terminal colours.

### Carrots Light

A cool, pale blue background like the bunny.net site, with the mascot's navy for text. The syntax roles match the dark variant, with each colour darkened enough to read on a light background: keywords in red-orange, functions in amber, strings in deep teal, constants in rose and types in leaf green.

| Colour | Hex | Used for |
| --- | --- | --- |
| mist-50 | `#F7FAFD` | Editor background |
| mist-100 | `#EAF2FA` | Panels, terminal, title bar |
| mist-200 | `#DDE8F3` | Popovers, active line |
| mist-300 | `#C5D5E5` | Borders, selection |
| navy-900 | `#0C223E` | Text, variables |
| blue-700 | `#2B5A8C` | Parameters, attributes |
| blue-600 | `#3E5F84` | Muted text |
| blue-500 | `#536E8E` | Comments, punctuation |
| blue-400 | `#7088A3` | Line numbers, disabled text |
| orange | `#D4690B` | Cursor, focus and other UI accents |
| amber | `#A84800` | Functions, warnings |
| coral | `#B0300C` | Keywords |
| rose | `#C42A5C` | Numbers, constants, tags |
| pink | `#CF1048` | Errors |
| leaf | `#357219` | Types, added lines, success, terminal green |
| sky | `#1F68A8` | Info, terminal blue |
| teal | `#0E6E8A` | Strings, terminal cyan |

## Adding an editor

1. Create `src/ports/<editor>.mjs` that exports `output` (the file to write) and `render(palette)` (returns the file contents).
2. Add it to the `ports` list in `scripts/build.mjs`.
3. Put the editor's packaging files, such as a manifest, in `ports/<editor>/`.
4. Run `npm run build` and take screenshots using the files in `samples/`.

## Adding a variant

Add another entry under `variants` in the palette, as `dark` and `light` are, with its own `colours` and the same set of `roles`. Every port picks it up on the next build.

## Releasing

1. Bump `version` in `package.json` and `ports/zed/extension.toml` to the same value.
2. Run `npm run build` and commit.
3. Tag and push: `git tag v0.2.0 && git push origin v0.2.0`.

The release workflow runs the same checks as CI, fails if the tag doesn't match both versions, and publishes a GitHub Release with `carrots-zed.json` and a zip of the Zed extension.

## Publishing the Zed extension

Zed extensions are published by opening a pull request against [zed-industries/extensions](https://github.com/zed-industries/extensions). Add this repo as a submodule and set `path = "ports/zed"` in its `extensions.toml` entry. Bump `version` in `ports/zed/extension.toml` for each release.

## Licence

MIT
