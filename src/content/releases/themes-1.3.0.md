---
tool: themes
name: "Zacess Themes"
version: "1.3.0"
date: "2026-12-07"
url: "https://github.com/zacesshq/themes/releases/tag/v1.3.0"
---

#### Added

- The VS Code extension has a status bar button. It names the current Zacess theme. A click switches between the light and the dark theme of the same pair. An arrow on each side steps to the previous or the next pair and keeps the side you are on. Yellow on Black and Cream have no partner, so a click on either opens the list of all ten themes. With any other theme the button reads "Zacess" and opens that list.
- Four commands in the Command Palette, under **Zacess Themes**: **Choose a Theme**, **Switch Between Light and Dark**, **Next Theme** and **Previous Theme**. The list previews each theme as you move through it and puts the old one back when you leave without choosing.
- Each part of the button has a spoken name and a tooltip that says what a click does. The arrows name the theme they lead to.
- While VS Code follows the system's colour mode, a choice is saved as the preferred light or dark theme and a message says when it will show. A workspace that sets its own theme gets a message too, since the choice cannot show there.
- `npm test` runs the extension's tests, which CI runs on every pull request.

#### Changed

- The extension now runs code, so it starts once VS Code has finished loading. It works in the browser, in a remote window, in a virtual workspace and in a workspace that is not trusted. It reads and writes only the colour theme settings.
