---
tool: themes
name: "Zacess Themes"
version: "1.6.0"
date: "2026-12-23"
url: "https://github.com/zacesshq/themes/releases/tag/v1.6.0"
---

#### Fixed

- The VS Code status bar button works while VS Code follows the system. Choosing a theme for the other side used to save it and show nothing. A click now lists only the themes that can show. The last row stops following the system and shows all ten (#107).
- The button works in the system's high contrast mode. VS Code reads two other settings there. A choice was saved where VS Code did not look and nothing changed.
- The button does the same thing on every theme. Zacess Cream and Zacess Yellow on Black are now a pair, where a click on either used to open the list (#107).
- A message says when VS Code refuses to save the theme, such as when the settings file has an error. It used to fail without a word.
- About 100 colours the VS Code themes left to the editor are now set. Many of VS Code's own choices were too faint on our backgrounds, down to 1:1. They include suggested text, inline debug values, the tabs of a split editor without the focus, the light bulb, badges, input messages, Source Control labels, chart colours, Markdown alerts and the levels in log files.
- Unused code is no longer faded to about half strength. It keeps its full colour and a dashed line marks it. Suggested text is outlined for the same reason.
- Branch labels in the Source Control graph are readable. Their text used the normal text colour on a coloured fill, which was yellow on yellow in Zacess Yellow on Black.
- Search results are readable in the JetBrains IDEs, Obsidian, Zed, Alacritty, WezTerm and Ghostty. The themes left the text colour, the fill or both to the app. Each now sets a pair we measure. Zed keeps its syntax colours on top of the fill. The fill is as strong as every one of them allows.
- Tabs are readable in WezTerm, Emacs and Chrome, with private windows and windows without the focus included. The current tab is underlined as well as coloured in WezTerm and Emacs.
- Completion lists show where you are in Neovim, Helix and Emacs. The scrollbar was close to the colour of the list. The current row in Emacs is now bold and underlined on a fill of its own.
- Coloured text in Zellij plus the shortcuts and process details in btop reach 7:1 in Zacess Light and Zacess Cream.
- Zed takes its scrollbar, minimap, indent guides, changed lines and jump labels from the theme. They were left to Zed.
- Sublime Text draws its block caret, fold marks and the search marks beside the scrollbar in our colours. kitty does the same for its three kinds of mark.
- The Firefox themes set the hovered and pressed buttons, the line between tabs and the cards on a new tab. A focus colour that Firefox never read is gone.
- An update with `install.sh` or `install.ps1` that loses its connection leaves the installed theme as it was.
- `npm run check` now refuses a VS Code theme that leaves any of these out, fades unused code or puts a fill behind code that the syntax colours are not measured on. It measures the new pairs in the other editors, terminals and browsers too.
