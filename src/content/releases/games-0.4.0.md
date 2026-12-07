---
tool: games
name: "Zacess Games"
version: "0.4.0"
date: "2026-11-04"
url: "https://github.com/zacesshq/games/releases/tag/v0.4.0"
---

#### Changed

- The Homebrew formula and the winget manifests under `packaging/` are kept at the current version with one `SHA256_` placeholder per platform, named after the release target. `packaging/fill-checksums.sh` writes copies with the sums from a release's `.sha256` files filled in. The packaging and release steps in `packaging/README.md` and `CONTRIBUTING.md` follow.
