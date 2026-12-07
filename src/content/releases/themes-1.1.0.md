---
tool: themes
name: "Zacess Themes"
version: "1.1.0"
date: "2026-12-06"
url: "https://github.com/zacesshq/themes/releases/tag/v1.1.0"
---

#### Fixed

- Colours a reader has to tell apart no longer look alike under colour vision deficiency. An independent audit of the VS Code themes with [vscode-theme-audit](https://github.com/mickaellherminez/vscode-theme-audit) 0.3.0 found 232 failures across the ten themes: 136 colours below their contrast floor and 96 pairs closer than 7 in CIEDE2000 in normal vision or under simulated protanopia, deuteranopia or tritanopia. All ten themes now pass with no failures. Each colour that moved keeps its theme's text floor on every surface, its hue family and as much of its strength as the pairs allow.
- Syntax and interface colours that moved, old to new:
  - Zacess Light: error `#810005` to `#6b0422`, keyword `#59029f` to `#030091`, control `#5e003c` to `#6b0243`, type `#003737` to `#014353`, parameter `#4c2300` to `#653931`, string `#004a0e` to `#264607` and number `#4c1b00` to `#431301`.
  - Zacess Dark: warning `#edc071` to `#e9b45a`, keyword `#d3bdff` to `#eac9fd`, control `#ffd2e6` to `#fbe0fd`, type `#03dedd` to `#23dfd0`, string `#1ee646` to `#92e118` and comment `#80c201` to `#8fc13c`.
  - Zacess Yellow on Black: error `#ffbeb5` to `#fab7af`, control `#0cedf6` to `#3df7fd`, function `#88c3ff` to `#90cbfe`, type `#e5c7ff` to `#c9a7d5`, parameter `#ffcca3` to `#f6c0a6`, string `#43f480` to `#7cfd8c` and number `#ffa77e` to `#f8a17a`.
  - Zacess Cream: error `#770004` to `#62031e`, control `#550036` to `#3b0849`, function `#004498` to `#3524cc`, parameter `#441f00` to `#522a24`, string `#00440c` to `#264002` and number `#451700` to `#3d0f00`.
  - Zacess High Contrast Dark: keyword `#f5c400` to `#f0f87f`, function `#8fd0ff` to `#b8c4fc`, type `#00f4e0` to `#28f6cb`, parameter `#ffcf9e` to `#febea7`, property `#c9a8ff` to `#c7a4fb`, string `#20fe34` to `#82f51d` and number `#ffb27a` to `#efa267`.
  - Zacess High Contrast Light: error `#8b0000` to `#8d0e3f`, keyword `#4b0091` to `#530091`, control `#8a0046` to `#8e004c`, function `#00347f` to `#00105d`, parameter `#6b3100` to `#6f352e`, string `#005518` to `#374e00`, number `#521e00` to `#4e1d00` and changed `#00307a` to `#002a74`.
  - Zacess Deep Contrast Dark: control `#ffabfd` to `#f9affa`, function `#ffdf5a` to `#ffed79`, number `#e19e00` to `#bfae31`, comment `#00c600` to `#97e008` and added `#00f000` to `#38f216`.
  - Zacess Deep Contrast Light: warning `#642600` to `#571b02`, control `#950094` to `#580083`, function `#824100` to `#7b3839`, property `#2e0078` to `#28017c`, string `#870000` to `#6e0116`, comment `#006108` to `#285d11`, added `#006108` to `#0b6023`, removed `#730000` to `#6c0902` and changed `#002ec2` to `#5c08b6`.
  - Zacess Warm Dark: error `#fca8a1` to `#f5a19e`, keyword `#f69d74` to `#fd9c3e`, control `#ffafc0` to `#fcafca`, function `#ffe8a1` to `#fefca8`, parameter `#ffd1ad` to `#fed6b1`, string `#abba6f` to `#a0bd77`, number `#ecb4d8` to `#d2bcef` and added `#94be7d` to `#8ec171`.
  - Zacess Warm Light: warning `#623d02` to `#6f470d`, keyword `#832a01` to `#901631`, control `#760244` to `#6d043e`, function `#744f01` to `#794b09`, type `#045247` to `#2f4b31`, parameter `#723902` to `#3f0f00`, property `#02318d` to `#012e89`, string `#04523a` to `#064f51`, number `#962b70` to `#630772`, comment `#625240` to `#3f3c09`, attribute `#8c4105` to `#95370a`, regex `#064045` to `#043d42`, added `#08651b` to `#3a5f18`, removed `#790411` to `#6f050f`, changed `#04488d` to `#074687` and the background only selection `#a0d2fe` to `#9dcffb`.
- The VS Code themes set about 60 colour keys they had left to VS Code's defaults, each from the palette: the six bracket pair colours, the test results, the merge editor's conflict marks, the symbol icons, the source control graph, the chat panel, the debug console, the exception label, the prominent, warning and error status bar items, the terminal's sticky scroll hover and the command centre.
- Selected text in a VS Code text field and in the debug console sits on a stronger block, so it keeps the selected text floor there. The editor's own selection is unchanged.

#### Changed

- Zacess High Contrast Light and Zacess Deep Contrast Light no longer use the 4.5:1 terminal allowance. Every one of their 16 terminal colours keeps 7:1 or more, with the normal colours at about 9:1 and the bright forms at about 7:1. Zacess Light and Zacess Cream keep the allowance. Every terminal, btop and the VS Code and JetBrains terminals follow.
- Every editor, terminal and browser file, the previews, the store images and the five Obsidian screenshots are redrawn from the new palette. The tables in ACCESSIBILITY.md, `docs/contrast.md` and `docs/palette.md` carry the new measurements.

#### Added

- `npm run audit` runs vscode-theme-audit 0.3.0 on the VS Code themes and CI fails on any failure. The build writes `editors/vscode/.vscode-theme-audit.json`, which sets two results aside with a reason each. The first is text on an unfocused selection in the five high contrast themes, where VS Code draws the selected text colour. The second is the selection against the current line in Zacess Warm Light, which differ by hue and not by lightness.
- ACCESSIBILITY.md has a section on the independent audit and names the Warm Light selection as a known limit in greyscale.
