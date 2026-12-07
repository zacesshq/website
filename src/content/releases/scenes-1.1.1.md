---
tool: scenes
name: "Zacess Scenes"
version: "1.1.1"
date: "2026-12-06"
url: "https://github.com/zacesshq/scenes/releases/tag/v1.1.1"
---

#### Changed

- The embedded palette moves to [Zacess Themes 1.2.0](https://github.com/zacesshq/themes/releases/tag/v1.2.0), so every scene draws in the colours the themes ship today. Most of what moved is syntax colours, each theme's error colour and the terminal colours of Zacess High Contrast Light and Zacess Deep Contrast Light, which are darker and now all reach 7 to 1. Every scene still passes its contrast, flash and 256 colour checks in all ten themes.

#### Fixed

- In `forest-stream` a leaf floating through a shaft of light keeps its own colour. The light used to wash it out. With the new Zacess Warm Light colours a washed out leaf could land on the same entry as the canopy in 256 colours.
