# Accessibility

This file covers how zacess.com is built. The [accessibility statement](https://zacess.com/accessibility/)
on the site is the public promise and sets the standard for every Zacess product.

## What every page meets

- WCAG 2.2 level AA, with text at 7:1 contrast or higher in light and dark modes.
- Real headings and landmarks, a skip link and the Atkinson Hyperlegible typeface.
- Everything works from the keyboard with a visible focus indicator.
- Every page works without JavaScript. Our own scripts only drive the colour mode control, the menu
  button on small screens and gentle motion that stops when reduced motion is requested.
- The colour mode control offers System, Light and Dark as labelled buttons that say which one is
  selected.
- Links open in the same tab and their text says where they go.
- The layout works at 400% zoom and on narrow phone screens without scrolling sideways.
- Colour is never the only way information is shown.

## How it is checked

`npm run verify` runs on every pull request and before every deploy. It checks the headings, every
internal link and fragment, the writing style, the Content Security Policy hash, the synced
documentation and its search index. It also holds the documentation's colours to 7:1 for text and
3:1 for lines and focus rings on every surface a page draws them on. A change that breaks any of
them does not merge and does not deploy.

> [!NOTE]
> Automated checks cannot prove a page is usable. A change to layout, navigation or a control is
> also checked by hand with the keyboard and at 400% zoom.

## Reporting a barrier

Use the [accessibility barrier form](https://github.com/zacesshq/website/issues/new?template=accessibility_barrier.yml)
or email [support@zacess.com](mailto:support@zacess.com). We treat a barrier as a bug.
