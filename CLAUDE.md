# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing website for Semagram Energy (https://semagram.energy) — "Accelerating Access to Power Grids". It is a **single static page** (`index.html`) styled with Tailwind CSS and a small amount of vanilla JS, deployed to Cloudflare via Wrangler. There is no framework, no router, no backend, and no test suite.

## Commands

```bash
npm run build-css   # one-shot Tailwind compile: src/css/tailwind.css -> assets/css/main.css
npm run tw-build    # same, but --watch (use this while developing)
npm run build       # compile CSS, then rebuild ./dist (index.html + assets + semagram_logo)
npm run deploy      # npm run build, then `wrangler deploy` to Cloudflare
```

There is no lint and no test runner (`npm test` is a stub that exits 1).

## Build / deploy flow

- Tailwind input is `src/css/tailwind.css`; the **compiled output `assets/css/main.css` is committed** and served directly. Editing `main.css` by hand is pointless — it gets overwritten on the next build. Style changes belong in `src/css/tailwind.css` (component rules), `tailwind.config.js` (colors and font), or as utility classes in `index.html`.
- Tailwind's `content` scan is **only `./index.html`** (see `tailwind.config.js`). Any class used solely from JS or injected dynamically will be purged from the build unless it also appears in `index.html`.
- `npm run build` regenerates the `dist/` directory from scratch (`rm -rf dist`). `dist/` is the Wrangler asset directory (`wrangler.jsonc` → `"directory": "./dist"`) and is gitignored, so it is a pure build artifact — never edit `dist/` directly.

## Page structure

`index.html` is one long document: a hero, a "Trusted by" row, then `<section>` blocks with the ids `solution` (How it works), `clients` (Who it's for), `powerarena`, `research`, `team`, and the footer `contact`. The header nav links to the last four.

`assets/js/main.js` is hand-written vanilla JS (no modules, no build step, no third-party libraries). It does three things:

- **Solver swap** (`data-web-swap`): Tellegen takes the place of "Your tools" as the row scrolls up; once a visitor clicks a block, scrolling no longer changes it.
- **One-line diagram** (`data-web-line`): draws itself from left to right when it scrolls into view.
- **Contact form** (`#demo-form`): posts to a Google Form with `no-cors`, so the response cannot be read. Full name and e-mail are required in that Google Form; if the page stops sending either one, submissions are lost with no error shown.

Both animations stay off for visitors who prefer reduced motion.

## Conventions

- Colors live in `tailwind.config.js` `theme.extend`: `primary`, `secondary`, `accent`, `accent-deep`, `tint`, `tint-soft`. Reuse these rather than hardcoding hex values.
- Component classes are in `src/css/tailwind.css`, grouped by section. Sizes in `cqw` follow the width of `.page`, which is a CSS container; the narrow layouts use `@container`, not media queries.
- Classes that JS adds (`.tellegen`, `.armed`, `.go`) stay outside `@layer`, otherwise Tailwind purges them.
- White sections share one layout: header on top, content full width.
- JS hooks use `data-web-*` attributes; match this pattern when adding interactive elements.
- The site is light-mode only.

## Important caveat

After changing `src/css/tailwind.css`, `tailwind.config.js`, or any Tailwind classes in `index.html`, you must run `npm run build-css` (or have `tw-build` watching) for changes to appear — the browser loads the committed `assets/css/main.css`, not the source.
