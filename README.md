# Design site elevation

Design handoff for making the design system's guidance site
(`cautious-lamp/frontend/docs`, served by **VitePress** at `/guidelines/`)
richer to read, without leaving Markdown. It also holds the app's new
homepage, its data viz section, its data tools and the Toolcraft section of its
Tools page, as finished code, and guides to a new layout for four of those tools and the
gradient generator.

## Developers: start here

There are eleven numbered pieces of work, then the pieces that follow them. Each has its own folder or guide.

**First, check your version.** The style guide, the homepage and the Markdown
blocks are built for `cautious-lamp` `main` at commit `758416f`:

```bash
git merge-base --is-ancestor 758416f HEAD 2>/dev/null && echo "Up to date" || echo "Older than 758416f"
```

- **Up to date:** jobs 4 and 5, and the page code for job 6, are already in your copy. Apply [the chart colors fix](data-viz/README.md#fix-the-default-chart-colors), a two-color patch. Do jobs 1 to 3, with **the style guide first**, then build the tools in job 6. Jobs 7 and 8 can follow any time after job 1, and job 9 after job 7's shared parts. Job 10 can be done at any time, and job 11 any time after job 1.
- **Older:** update to `main` if you can. That gives you the same head start. If you can't yet, start with jobs 4 to 6, then update before job 1.

| Job | Guide | What it touches |
| --- | --- | --- |
| **1. The style guide** | [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) | Apply one patch, install one font. |
| **2. The new homepage** | [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md) | Copy one folder and a test, replace `Home.vue`. |
| **3. The Markdown blocks** for the guidance site | [`docs/INTEGRATION.md`](docs/INTEGRATION.md) | Copy one folder, apply one small patch. |
| **4. The data viz section** | [`data-viz/README.md`](data-viz/README.md) | Copy one folder, apply one small patch. Already in `main` since `758416f`, except [the chart colors fix](data-viz/README.md#fix-the-default-chart-colors). |
| **5. The data tools**: chart, map, timeline, table and color scale | [`tools/README.md`](tools/README.md) | One folder per tool. Copy it; the chart builder also has one small patch. Already in `main`. |
| **6. Toolcraft on the Tools page** | [`tools/toolcraft/README.md`](tools/toolcraft/README.md) | Copy two folders, apply one small patch (already in `main`). Then build the tools and host them. |
| **7. A new layout for the data tools**: chart, map, timeline and table | [`data-viz/generator-layout/README.md`](data-viz/generator-layout/README.md) | Design boards and a step-by-step guide, not finished code. One shared pull request, then one for each tool. |
| **8. Tables for the dashboard patterns page** | [`data-viz/dashboard-patterns/README.md`](data-viz/dashboard-patterns/README.md) | A screenshot of each section, with the finished tables and styles to paste in. One pull request. |
| **9. A new layout for the gradient generator** | [`tools/gradient-generator/README.md`](tools/gradient-generator/README.md) | Design boards and a step-by-step guide, not finished code. One pull request, after job 7's shared parts. |
| **10. The photosensitivity tool** | [`tools/photosensitivity/README.md`](tools/photosensitivity/README.md) | Apply one patch, then deploy the backend and frontend together. The server needs FFmpeg, which the Docker image includes. |
| **11. The Getting started section** | [`getting-started/README.md`](getting-started/README.md) | All 19 pages: the chosen design boards and the finished code. Copy one folder, apply one small patch. Needs job 1. |
| **After 11. The Guidelines section** | [`guidelines/README.md`](guidelines/README.md) | 20 Markdown pages: the chosen design boards and the finished code. Copy one folder. Needs job 1, and includes job 3. |
| **After Guidelines. The AI section** | [`ai/README.md`](ai/README.md) | 11 Markdown pages: the chosen design boards and the finished code. Copy one folder, apply one small patch. Needs the Guidelines section. |
| **After AI. The HCD section** | [`hcd/README.md`](hcd/README.md) | Seven Markdown pages and the 31 Laws of UX pages: the chosen design boards and the finished code. Copy one folder, apply one small patch. Needs the AI and Getting started sections. |
| **After HCD. The page not found page** | [`not-found/README.md`](not-found/README.md) | **The only 404 page: use it for every missing address or broken link, in Vue and VitePress.** The chosen design board and the finished code. Copy one folder, apply one small patch. |
| **After HCD. The Patterns section** | [`patterns/README.md`](patterns/README.md) | 13 pattern pages, in Markdown: the chosen design boards and the finished code. Copy one folder, remove one old page, apply one small patch. Needs the HCD section. |
| **After Patterns. Make it work for everyone** | [`make-it-work-for-everyone/README.md`](make-it-work-for-everyone/README.md) | One accessibility section, the same on every page of guidance. Copy one folder, apply two small patches. Needs the Patterns section. |
| **After that. Anatomy of** | [`anatomy-of/README.md`](anatomy-of/README.md) | One name and one design for the section that names the parts of something. Copy one folder, apply one small patch. Needs Make it work for everyone. |
| **After that. The Data viz guides' new layout** | [`data-viz-guides/README.md`](data-viz-guides/README.md) | The blue hero, "On this page" and the gray Related box on all five guides, with one Sources section. Apply one patch, copy two tests. Needs Anatomy of and the page not found page. |
| **After that. The code patterns and Pattern status** | [`patterns/code-and-status/README.md`](patterns/code-and-status/README.md) | Six code patterns in one layout, a read-only status page, and a fifth status, Sunsetting. Copy one folder, apply one patch. Release the server and the app together. Needs everything above. |
| **After that. The dashboard guides** | [`dashboard-guides/README.md`](dashboard-guides/README.md) | New layouts for the four dashboard guides, and the Markdown blocks they need. Copy one folder, apply one patch. Needs everything above. |
| **After that. Component pages, Component status and Loupe** | [`components/README.md`](components/README.md) | One template for every component page, with Text input as the example, a read-only status page, and a new Loupe page. Also renames the list on every overview page to "In this section". Copy one folder, apply one patch. Needs everything above. |
| **After that. The tool references** | [`tools/references/README.md`](tools/references/README.md) | New layouts for JAWS commands, Penpot for beginners and Units of measure, in Markdown, with the blocks to put your content in. Copy one folder, apply one patch. Needs everything above. |
| **Last. One size for every hero** | [`app/hero-size.patch`](app/hero-size.patch) | Makes every blue hero 296 pixels tall, in the app and on the guidance site. [Apply one patch](#one-size-for-every-hero). Needs everything above. |
| **Then: move Accessibility** | [`getting-started/MOVE_ACCESSIBILITY.md`](getting-started/MOVE_ACCESSIBILITY.md) | The page moves from Guidelines to Getting started → Foundations. Small edits to seven files, and one new one. |
| **After 11. The overview pages** | [`overview-pages/README.md`](overview-pages/README.md) | The overview page for nine sections: the approved design boards and the finished code. Copy one folder, apply one small patch. Needs jobs 1 and 11. |

**If you added the heroes before December 30, 2026,** their blue was slightly more purple
than the other cards. This makes them match, in the app and on the guidance site. The folders
here already have the fix, so if you copy them now you can skip it:

```bash
git apply --3way ../design-site-elevation/app/hero-blue.patch
```

The design boards still show the old blue. Follow the code.

### One size for every hero

Do this last, after every section is in:

```bash
git apply --3way ../design-site-elevation/app/hero-size.patch
```

- Every blue hero is 296 pixels tall, with the same spacing, type and illustration size. Its width follows the page's column.
- A name of 20 letters or more is smaller in a page's column, so it takes fewer lines.
- On a tablet's narrow column, the illustration is smaller. On phones the height fits the words.
- The height is a minimum, so enlarged text is never cut off.

The sizes are in `PageHeroPanel.vue` and `DocHero.vue`. Change both together: `tests/heroSize.test.js`
fails if they differ. The design boards show the older heights, so follow the code. If you copy an
earlier folder again later, apply this patch again.

**Fixes to make in the app.** These are notes, with no code yet:

- **Loupe doesn't fully work without a mouse.** Component details and the layout list can't be reached from a keyboard. See [`components/LOUPE_KEYBOARD.md`](components/LOUPE_KEYBOARD.md).

## The Markdown blocks

Writers keep writing Markdown. A markdown-it plugin turns a small set of new
blocks into designed components at build time, a hero sits above every page,
and a few scripts make the interactive blocks work. Nothing here is a fork:
the code drops into the existing VitePress site, and the only edits to
existing files are three small ones in [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch).

## What's in here

| Folder | What it is |
| --- | --- |
| [`artboards/png/`](artboards/png) | The design boards, as images. Their colors, type and buttons follow the style guide. `docs/screenshots/` shows the built site. |
| [`artboards/html/Home.html`](artboards/html/Home.html) | The new homepage, live: open it in a browser to see the animation, the role picker, the live button and dark mode. |
| [`animation/hero-compass.html`](animation/hero-compass.html) | The hero animation on its own, in one file that opens in any browser. |
| [`artboards/source/`](artboards/source) | The boards' source, from the design canvas. `npm run artboards` re-renders the PNGs. |
| [`HANDOFF.md`](HANDOFF.md) | The design: what each board proposes and why. |
| [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) | The style guide work: how to add it, the rules, and what stays as it is. |
| [`docs/INTEGRATION.md`](docs/INTEGRATION.md) | How to add the code to the VitePress site, step by step. |
| [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md) | How to add the new homepage to the app, step by step. |
| [`docs/OVERVIEW_PAGES.md`](docs/OVERVIEW_PAGES.md) | The layout every section's overview page follows, taken from Guidelines. |
| [`docs/BLOCKS.md`](docs/BLOCKS.md) | The writer's reference: every block's syntax. |
| [`docs/screenshots/`](docs/screenshots) | The homepage and the example pages, running in the real app and site with this code. |
| [`app/frontend/docs/`](app/frontend/docs) | The Markdown blocks' code, laid out exactly where it goes in the app repo. |
| [`app/frontend/src/`](app/frontend/src) and [`tests/`](app/frontend/tests) | The new homepage's code and tests, laid out exactly where they go in the app repo. |
| [`app/style-guide-alignment.patch`](app/style-guide-alignment.patch) | The app's tokens, components, pages and docs, aligned with the style guide. |
| [`app/hero-blue.patch`](app/hero-blue.patch) | Makes the heroes' blue match the other cards, for copies that already have the heroes. |
| [`app/hero-size.patch`](app/hero-size.patch) | Makes every blue hero the same size. |
| [`app/vitepress-wiring.patch`](app/vitepress-wiring.patch) | The edits to `config.js`, `theme/index.js` and `Layout.vue`. |
| [`data-viz/`](data-viz) | The data viz section: guidance pages, illustrations and how to add them. Also a fix for the default chart colors, and [the new layout](data-viz/generator-layout) for four data tools, and [tables](data-viz/dashboard-patterns) for the dashboard patterns page. |
| [`getting-started/`](getting-started) | The Getting started section: a board for each of the 19 pages, the code, and how to add it. |
| [`guidelines/`](guidelines) | The Guidelines section: a board for each of 20 pages, the code, and how to add it. |
| [`ai/`](ai) | The AI section: a board for each of the 11 pages, the code, and how to add it. |
| [`hcd/`](hcd) | The HCD section: a board for each page, the code, and how to add it. Also [an icon to change](hcd/SUS_ICON.md). |
| [`patterns/`](patterns) | The Patterns section: a board for each of the 13 pages, the code, and how to add it. Also [the code patterns and the status page](patterns/code-and-status). |
| [`make-it-work-for-everyone/`](make-it-work-for-everyone) | The accessibility section that every page of guidance shares, and how to add it. |
| [`anatomy-of/`](anatomy-of) | The "Anatomy of" section, on every page where it fits, and how to add it. |
| [`data-viz-guides/`](data-viz-guides) | The guidance layout for the five Data viz guides, and how to add it. |
| [`dashboard-guides/`](dashboard-guides) | The four dashboard guides: a board for each, the code, and how to add it. |
| [`not-found/`](not-found) | The page not found page: its board, the code, and how to add it. |
| [`components/`](components) | The component page template and [how to add a page](components/COMPONENT_TEMPLATE_GUIDE.md), Component status, and the Loupe page: boards, the code, and how to add it. Also [a keyboard fix for Loupe](components/LOUPE_KEYBOARD.md). |
| [`tools/references/`](tools/references) | JAWS commands, Penpot for beginners and Units of measure: a board for each, the code, and how to add your content. |
| [`removals/`](removals) | Twelve app pages and seven documentation pages to take out, and how. |
| [`overview-pages/`](overview-pages) | The overview page for nine sections: a board for each, the code, and how to add it. |
| [`tools/`](tools) | Five data tools, one folder each, with steps for each. Also the [new layout for the gradient generator](tools/gradient-generator) and [fixes for the photosensitivity tool](tools/photosensitivity). |
| [`tools/toolcraft/`](tools/toolcraft) | The Toolcraft section of the Tools page: its layout, code, build and hosting. |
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

The first three pieces were applied, in order, to a clean copy of `cautious-lamp`
`main` (758416f).

The data viz section was applied to the commit before it was merged (5caa187):
the result is identical to `main`, before or after the style guide.

Each data tool was added on its own to the oldest version it supports, and all five
together: tests, checks and build pass (see [`tools/README.md`](tools/README.md#verified)).
The Toolcraft section was added to two older versions with the same result.

The guidance site was built with its own VitePress (1.6.4): the build passes, every example page
renders in light and dark (see `docs/screenshots/`), and the patch applies
cleanly with `git apply`.

With the homepage in, the app's full test suite, its style, icon and component
checks and its build all pass. An automated accessibility scan (axe, WCAG 2.2 AA)
finds no problems on the homepage (light, dark, tablet and phone) or the example
pages (light and dark).
