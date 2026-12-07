---
tool: scenes
name: "Zacess Scenes"
version: "0.6.0"
date: "2026-11-03"
url: "https://github.com/zacesshq/scenes/releases/tag/v0.6.0"
---

#### Added

- The crate is published on crates.io, so `cargo install zacess-scenes` builds the program from the source of this release. The crate carries the code, the docs and the licence; the gallery stills, the showcase frames, the packaging files and the scripts stay out of it.
- The Homebrew formula for the `zacesshq/tap` tap and the winget manifests for `Zacess.Scenes` are filled in for this release, so the tap and the winget submission follow straight from the release files.
- A diagram in the README of how a scene is drawn: the settings, the theme, the scene, the renderer and where a frame goes.

#### Changed

- The README's install section covers each route on its own: Homebrew on macOS and Linux, winget on Windows, Cargo from crates.io, the release archives for each platform with the checksum check and a script that fetches the newest release for the machine it runs on.
- Community files follow the [AI policy](https://github.com/zacesshq/.github/blob/main/AI_POLICY.md): pull requests declare AI use and issue forms ask whether AI helped. Security reports go to security@zacess.com.
- Routine tidy-up.
