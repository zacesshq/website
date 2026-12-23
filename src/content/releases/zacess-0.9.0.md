---
tool: zacess
name: "Zacess app"
version: "0.9.0"
date: "2026-12-23"
url: "https://github.com/zacesshq/zacess/releases/tag/v0.9.0"
---

#### Added

- With Zacess installed from the browser you can open a file in it straight from the file manager with **Open with**, where the browser and the system support that.
- When your browser has not promised to keep a recording, we say so once it is saved and under the list. Export it to keep it.
- A lecture is kept in this browser as it goes. When the tab or the browser closes before you save, the Lecture page gives it back with its slides and their text. Before this it was lost.

#### Changed

- A short equation such as `1+2=3` is read aloud and exported as an equation even when the scan has no spaces in it. A range such as `n=10-20` stays as text.
- OpenDocument text keeps its heading levels. The title of an OpenDocument slide is a heading and appears in the outline.
- The category names in a chart's table are row headings. A screen reader can say which category a value belongs to.
- The command line finds QR codes and barcodes in the pictures of a Word file, as the browser version already did.
- Lecture takes as long to judge a picture at the end of a long lecture as at the start. Before this it slowed down with every slide.

#### Fixed

- A screen reader hears when we cannot keep the screen on during a lecture or a recording. Before this the line was only shown.
- A recording stopped straight after it started could keep the screen on. We let the screen sleep once the recording has stopped.
- When the camera or a recording stops while the page is out of view, a screen reader hears why on your return.
- When a call or another app holds the microphone during a recording, we say so and count the time as missed. Before this it was saved as silence with no word about it.
- A recording stopped right after the device wakes keeps the time it missed.
- When a call or another app holds the camera during a lecture, we say so and carry on once it is back. Before this the last picture was judged as the same slide over and over.
- Lecture finds the slide in the camera's picture and straightens it before judging it. Before this a slide that filled only part of the picture, was tilted or was seen from one side was often taken for the slide before it.
- Slides that share a template are kept apart. Before this a slide with the same title bar and layout often took the place of the one before it.
- A slide that keeps changing, such as a page written on by hand, is kept as it was last seen. Before this nothing after its thirtieth change was kept.
- Turning the phone part way through a lecture no longer stops the camera.
- Greying out the earlier bullets or dimming the lights no longer starts a new slide.

#### Also new since v0.8.0

These were in 0.8.1, which had no release of its own.

#### Changed

- The first equation reading in a picture shows how much of the 134 MB download has arrived, with a bar and a percentage. A screen reader hears it in steps of a tenth.
- A build takes the equation model files from a cache checked against their SHA-256 before it tries Hugging Face. When no copy can be found the build stops and says which file to fetch and where it goes. CI keeps the files in its own cache.
- Oxlint also checks the browser build's scripts and the equation worker.
- A new test opens a Word file with over 20 MiB of pictures. The browser check opens one with about 13 MiB of real pictures in Chromium. Before 0.8.0 about 7.5 MiB was the most a Word file could hold. Another test shows the Word element count leaves out chart caches, custom XML and the glossary, which the Word reader never parses.

#### Fixed

- Paste text with only formatting on the clipboard opens the paste box and says nothing readable was found, in place of an alert asking for text.
- The README and the capture, braille, import and browser guides match what the code does now.
