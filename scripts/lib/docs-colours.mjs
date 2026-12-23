// @ts-check
// two quiet colours the high contrast themes have no name for, both worked out from the theme's own
// text and background: the line under a table row and the tint behind a piece of inline code.
// /docs/theme.css writes them and check-contrast.mjs holds them to the same floors as the rest

/**
 * a colour part of the way from the background to the text
 * @param {string} text
 * @param {string} background
 * @param {number} share 0 is the background and 1 is the text
 */
const between = (text, background, share) => {
  const [t, b] = [text, background].map((hex) => (hex.replace("#", "").match(/../g) ?? []).map((x) => parseInt(x, 16)));
  return `#${b.map((v, i) => Math.round(v + (t[i] - v) * share).toString(16).padStart(2, "0")).join("")}`;
};

/** @param {{ foreground: string, background: string }} ui */
export const quiet = (ui) => ({
  rule: between(ui.foreground, ui.background, 0.5),
  chip: between(ui.foreground, ui.background, 0.09),
});
