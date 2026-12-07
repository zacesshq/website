---
tool: games
name: "Zacess Games"
version: "1.1.0"
date: "2026-11-08"
url: "https://github.com/zacesshq/games/releases/tag/v1.1.0"
---

#### Added

- A background sound under each game, beside the music, from the Zacess Scenes background sounds: a machine room hum under Stackline, Merge Gates, Trace, Rooms, Relay and Heatsink, a slow pad under Termle and Signal, birdsong under Drift, wind under Through Ball, distant traffic under Slipstream, a night bed under Array Guard and rain under Touch Typing and Learn to Code. It is off until turned on with `}`, `--background` or `ZACESS_AMBIENT=1`, starts at 15 out of 100 and `{` turns it down and off at 0. The level and whether it is on are remembered. It stops with the music while a game is paused or its page is open.
- A warning tone: two even notes that sound once when something needs attention soon. Slipstream sounds it as the fuel drops below a quarter, Heatsink as the chip passes 70 percent of the way to its limit and Array Guard as a dish loses its last shield. Each comes with a written line and the warning colour on screen at the same moment. Calm mode in Heatsink never sounds it.
- `zacess-games sounds` plays the warning tone with the other effects and six seconds of each game's background sound after its music.
- The flags `--no-background` and `--background-volume`. The settings keys `setting-background-on` and `setting-background-volume` keep the choice.

#### Changed

- Builds on Zacess Scenes 1.1.0, which brings the five new background sounds the games use.
- The status bar names the background sound's level while it is on, such as `FX 35% · Music 20% · Background 25%`.
- The how-to-play pages and the pause screen list the `{` and `}` keys.
