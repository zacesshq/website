---
tool: scenes
name: "Zacess Scenes"
version: "0.5.1"
date: "2026-11-01"
url: "https://github.com/zacesshq/scenes/releases/tag/v0.5.1"
---

#### Fixed

- Follow mode on Windows no longer stops with "watch stopped: Access is denied" once a channel's log passes 256 KB. Emptying the log at the start of a follow now uses a handle opened for writing, since Windows refuses to shorten a file through an append-only one.
