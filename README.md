# Design site elevation

Design handoff for making the design system's guidance site
(`cautious-lamp/frontend/docs`, served by **VitePress** at `/guidelines/`)
richer to read, without leaving Markdown. It also holds the app's new
homepage, as finished Vue code.

## Developers: start here

There are three pieces of work. **Do the style guide first**: the other two are
built on it, and can then go in either order.

| Job | Guide | What it touches |
| --- | --- | --- |
| **1. The style guide** | [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) | Apply one patch, install one font. |
| **2. The new homepage** | [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md) | Copy one folder and a test, replace `Home.vue`. |
| **3. The Markdown blocks** for the guidance site | [`docs/INTEGRATION.md`](docs/INTEGRATION.md) | Copy one folder, apply one small patch. |

## The Markdown blocks

Writers keep writing Markdown. A markdown-it plugin turns a small set of new
blocks into designed components at build time, a hero sits above every page,
and a few scripts make the interactive blocks work. Nothing here is a fork:
the code drops into the existing VitePress site, and the only edits to
existing files are three small ones in [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch).

## What's in here

| Folder | What it is |
| --- | --- |
| [`artboards/png/`](artboards/png) | The design boards, as images. They were drawn before the style guide work: use them for layout and heroes, and `docs/screenshots/` for colors, type and buttons. |
| [`artboards/html/Home.html`](artboards/html/Home.html) | The new homepage, live: open it in a browser to see the animation, the role picker, the live button and dark mode. |
| [`animation/hero-compass.html`](animation/hero-compass.html) | The hero animation on its own, in one file that opens in any browser. |
| [`artboards/source/`](artboards/source) | The boards' source, from the design canvas. `npm run artboards` re-renders the PNGs. |
| [`HANDOFF.md`](HANDOFF.md) | The design: what each board proposes and why. |
| [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) | The style guide work: how to add it, the rules, and what stays as it is. |
| [`docs/INTEGRATION.md`](docs/INTEGRATION.md) | How to add the code to the VitePress site, step by step. |
| [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md) | How to add the new homepage to the app, step by step. |
| [`docs/BLOCKS.md`](docs/BLOCKS.md) | The writer's reference: every block's syntax. |
| [`docs/screenshots/`](docs/screenshots) | The homepage and the example pages, running in the real app and site with this code. |
| [`app/frontend/docs/`](app/frontend/docs) | The Markdown blocks' code, laid out exactly where it goes in the app repo. |
| [`app/frontend/src/`](app/frontend/src) and [`tests/`](app/frontend/tests) | The new homepage's code and tests, laid out exactly where they go in the app repo. |
| [`app/style-guide-alignment.patch`](app/style-guide-alignment.patch) | The app's tokens, components, pages and docs, aligned with the style guide. |
| [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch) | The edits to `config.js`, `theme/index.js` and `Layout.vue`. |
| [`test/`](test) | Tests for the Markdown plugin. |

## Quick start (Markdown blocks)

```bash
npm install
```

```bash
npm test
```

Then follow [`docs/INTEGRATION.md`](docs/INTEGRATION.md) to add it to the site.

## Verified

All three pieces were applied, in order, to a clean copy of `cautious-lamp`
`main` (758416f).

The guidance site was built with its own VitePress (1.6.4): the build passes, every example page
renders in light and dark (see `docs/screenshots/`), and the patch applies
cleanly with `git apply`.

With the homepage in, the app's full test suite, its style, icon and component
checks and its build all pass. An automated accessibility scan (axe, WCAG 2.2 AA)
finds no problems on the homepage in light, dark or at tablet and phone size. On
the example pages it finds one: VitePress's own green in code samples, at 4.28:1 in light.
