# Shared parts

What every section uses. **Do this first.** It brings the app in line with the style guide, then adds
the shared components and the Markdown blocks.

## Steps

Run these from the root of `cautious-lamp`, on a new branch off `main`, with this repo cloned next to it.

**1. Apply the style guide.** It updates the app's colors, type, components and pages. [What it changes](STYLE_GUIDE.md).

```bash
git apply --3way ../design-site-elevation/common/style-guide.patch
```

**2. Copy the shared parts:**

```bash
cp -R ../design-site-elevation/common/frontend .
```

**3. Connect them:**

```bash
git apply --3way ../design-site-elevation/common/shared.patch
```

**4. Install.** There's one new package, the Inter font:

```bash
npm install
```

**5. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

```bash
npm test --prefix backend
```

**6. Release the server and the app together.** This adds a fifth status, Sunsetting, to both.

Then do [Getting started](../getting-started/README.md).

## What's in here

| Path | What it is |
| --- | --- |
| `style-guide.patch` | The style guide, applied to the whole app |
| `frontend/` | New shared files, laid out where they go in the app |
| `shared.patch` | Small edits to shared files that already exist |
| `artboards/` | The Markdown blocks' boards: [1](artboards/blocks-1.png), [2](artboards/blocks-2.png), [3](artboards/blocks-3.png) |

**In `frontend/`:**

| Path | What it is |
| --- | --- |
| `src/components/ui/` | Shared components, such as the blue hero (`PageHeroPanel`), "On this page" (`PageAside`) and Sources (`PageSources`) |
| `src/components/overview/` | The layout every overview page uses |
| `src/data/`, `src/utils/`, `src/styles/` | Section names, sources and the hero's colors |
| `src/data/guidancePages.js` | The guides VitePress renders. Add a new guide's address here, and the app's menus and search open it there |
| `docs/.vitepress/` | The Markdown blocks: how they're read, and how they look |
| `tests/` | Tests for all of these |

## Guides

| Guide | For |
| --- | --- |
| [The style guide](STYLE_GUIDE.md) | The rules for color, type, buttons and forms |
| [Writing with the blocks](BLOCKS.md) | Every Markdown block, and how to type it |
| [Sections every guide shares](PAGE_SECTIONS.md) | "Make it work for everyone", "Anatomy of" and Sources |
| [Overview pages](OVERVIEW_PAGES.md) | The one layout they all follow |
| [Pages to remove](REMOVE_PAGES.md) | 19 old pages to take out, after every section is in |

## The blue hero

Every blue hero is 296 pixels tall, in the app and on the guidance site. Its width follows the page's column.

- It's two files, `PageHeroPanel.vue` and `DocHero.vue`. Change both together: `tests/heroSize.test.js` fails if they differ.
- Its blue is the same as every other blue card. `tests/heroColor.test.js` checks that.
- A long title is smaller in a page's column. On phones, the height fits the words.
- Many boards show older heights and an older blue. Follow the code.

## Settings for the blocks

All optional, passed to `md.use(designBlocks, { … })`.

| Option | Used by | Example |
| --- | --- | --- |
| `base` | Site links in blocks | `'/guidelines/'` |
| `glossary` | `[[term]]` | `{ 'focus ring': { definition: '…', href: '/accessibility#focus' } }` |
| `glossaryPath` | Where terms link if they have no `href` | `'/glossary'` |
| `resolvePage` | `::: related` cards | `pagesFrom(docsDir, { base })` |
| `resolveTitle` | `::: choose` answers given as a title only | `(title) => '/components/' + slug(title)` |
| `askLink` | "Question not here?" under `::: faq` | `{ href: 'https://…', label: 'Ask in #design-system' }` |
| `previews` | `::: anatomy <name>` with no preview of its own | `{ button: '<UiButton>Save</UiButton>' }` |
| `tokenGroups` | Extra groups for ```` ```tokens <group> ```` | `{ brand: ['accent', 'accent-hover'] }` |
| `contrastAgainst` | Background for token contrast | `'surface-base'` (default) |
| `toolLinks` | "Open the full tool" link | `{ 'contrast-checker': '/tools/color-contrast-checker' }` |
| `onWarning` | Unknown terms, missing pages | `(msg, page) => console.warn(page, msg)` |

Previews can use any component you add to `installDesignBlocks(app, { … })` in `theme/index.js`. Import each `.vue` file
directly. Don't import the kit's `index.js` whole, because some of it needs the app's router.
