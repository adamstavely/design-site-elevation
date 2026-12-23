# Design site elevation

Design handoff for making the design system's guidance site
(`cautious-lamp/frontend/docs`, served by **VitePress** at `/guidelines/`)
richer to read, without leaving Markdown. It also holds the design for the
new homepage and its hero animation.

Writers keep writing Markdown. A markdown-it plugin turns a small set of new
blocks into designed components at build time, a hero sits above every page,
and a few scripts make the interactive blocks work. Nothing here is a fork:
the code drops into the existing VitePress site, and the only edits to
existing files are three small ones in [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch).

## What's in here

| Folder | What it is |
| --- | --- |
| [`artboards/png/`](artboards/png) | The ten design boards, as images. Start here. |
| [`artboards/html/Home.html`](artboards/html/Home.html) | The new homepage, live: open it in a browser to see the animation, the role picker, the live button and dark mode. |
| [`animation/hero-compass.html`](animation/hero-compass.html) | The hero animation on its own, in one file that opens in any browser. |
| [`artboards/source/`](artboards/source) | The boards' source, from the design canvas. `npm run artboards` re-renders the PNGs. |
| [`HANDOFF.md`](HANDOFF.md) | The design: what each board proposes and why. |
| [`docs/INTEGRATION.md`](docs/INTEGRATION.md) | How to add the code to the VitePress site, step by step. |
| [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md) | The new homepage: what changes, and how to use the animation. |
| [`docs/BLOCKS.md`](docs/BLOCKS.md) | The writer's reference: every block's syntax. |
| [`docs/screenshots/`](docs/screenshots) | The example pages, built by the real site with this code, light and dark. |
| [`app/frontend/docs/`](app/frontend/docs) | The Markdown blocks' code, laid out exactly where it goes in the app repo. |
| [`app/frontend/src/components/home/`](app/frontend/src/components/home) | The hero animation, as a Vue component. |
| [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch) | The edits to `config.js`, `theme/index.js` and `Layout.vue`. |
| [`test/`](test) | Tests for the Markdown plugin. |

## Quick start

```bash
npm install
```

```bash
npm test
```

Then follow [`docs/INTEGRATION.md`](docs/INTEGRATION.md) to add it to the site.

## Verified

The code was applied to a clean copy of `cautious-lamp` `main` (758416f) and
built with its own VitePress (1.6.4): the build passes, every example page
renders in light and dark (see `docs/screenshots/`), and the patch applies
cleanly with `git apply`.
