---
tool: themes
name: "Zacess Themes"
version: "1.2.0"
date: "2026-12-06"
url: "https://github.com/zacesshq/themes/releases/tag/v1.2.0"
---

#### Added

- Two variables recolour an Obsidian theme from a CSS snippet: `--zacess-accent` and `--zacess-highlight`. Every place a theme draws its accent points at the first. The find match outline and the focused graph node point at the second, as do the cursor and the focus ring in the looks that already draw them in that colour. Each default is the theme's current colour, so nothing changes until a snippet sets one. Before this, recolouring a theme meant overriding about 60 variables. The idea came from a reader who needs high contrast but finds the default yellow straining ([discussion 17](https://github.com/orgs/zacesshq/discussions/17)).
- `editors/obsidian/README.md` has a guide with the snippet, what each variable covers and each look's defaults. Each of the five theme READMEs links to it.

#### Changed

- `npm run check` resolves a variable that points at the accent or the highlight before it measures it, so every Obsidian pair is still measured on the colour it shows by default.
