# Contributing to the Zacess website

This repository is the source of [zacess.com](https://zacess.com). A problem with a Zacess product
belongs in that product's repository. A problem with the site itself belongs here.

## Before you start

- Open an issue first for anything bigger than a typo, so we can agree the change before you spend
  time on it.
- Most product pages are generated. The themes, scenes, games and profile data in `src/data`, the
  documentation pages and the release notes are copied from each product's newest release by the
  sync scripts. Never edit them by hand: fix the source in the product repository and the next
  release brings it here.

## Working on it

Use Node 24.

```sh
npm ci
npm run dev       # local preview
npm run check     # astro check
npm run build     # syncs every product, builds dist/ and the search index
npm run verify    # headings, links, writing style, the CSP hash, the docs and contrast floors
```

The sync scripts read public GitHub releases. Set `GITHUB_TOKEN` if you hit the API rate limit.
The documentation sync draws Mermaid diagrams with a headless browser: run
`npx puppeteer browsers install chrome` once.

## What every change keeps

- WCAG 2.2 AA on every page, with text at 7:1 contrast or higher.
- Everything works from the keyboard with a visible focus indicator.
- Every page works without JavaScript. Motion follows the reduced motion setting.
- The layout reflows at 400% zoom and on narrow phone screens without scrolling sideways.
- No new third-party script, font or request. The security headers in `public/_headers` stay as
  strict as they are.

The pull request template lists the checks. [ACCESSIBILITY.md](ACCESSIBILITY.md) has the detail.

## Pull requests

- One change per pull request, with `Closes #N` when an issue exists.
- Every check must pass before a review. A merge to `main` deploys the site.

By contributing you agree that your work is licensed under this repository's [LICENSE](LICENSE)
and that you will follow the [Code of Conduct](CODE_OF_CONDUCT.md).
