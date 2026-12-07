---
tool: profile
name: "Zacess Profile"
version: "1.0.1"
date: "2026-12-06"
url: "https://github.com/zacesshq/profile/releases/tag/v1.0.1"
---

#### Changed

- The ten starter profiles carry the colours of
  [Zacess Themes 1.2.0](https://github.com/zacesshq/themes/releases/tag/v1.2.0), so a profile and
  the theme of the same name draw the same colours again. The values that moved are mostly syntax colours
  and the error colour. Every profile still passes `zprf check` at its own floors.
- Zacess High Contrast Light and Zacess Deep Contrast Light have darker terminal colours. All
  sixteen now reach the 7:1 terminal floor, so neither profile needs a `dim` list any more.
- ACCESSIBILITY.md lists the newly measured ratios and closest pairs for all ten profiles. The
  README no longer says the two light profiles use `terminal_dim`.

#### Fixed

- The browser extension test no longer fails now and then: it waits for the options page a fresh install opens by itself before opening its own.
