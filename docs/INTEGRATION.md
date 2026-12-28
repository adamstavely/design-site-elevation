# Adding the blocks to the VitePress site

**Do [the style guide](STYLE_GUIDE.md) first.** The blocks use the tokens it adds.

Everything here goes into **`frontend/docs/`** in `cautious-lamp`, the
VitePress site served at `/guidelines/`. Nothing else in the app changes,
and no new dependencies are needed: VitePress already ships markdown-it.

The folder `app/frontend/docs/` in this repo mirrors the app's layout, so
each file goes to the same path in the app.

## How it works

```
 page.md ──► markdown-it (VitePress) ──► Vue component ──► static HTML ──► browser
              │                                                         │
              └ design-blocks/plugin.js                                 └ theme/design-blocks/
                 turns ::: hero, ::: do, ```tokens …                       install.js runs
                 into HTML at build time                                   enhance.js on every page:
                 puts the hero in frontmatter.hero                         copy, tabs, saved checklists,
                                                                           live token values, slider…
```

1. **At build time**, VitePress renders each page's Markdown with markdown-it.
   The plugin (`.vitepress/design-blocks/`) adds the new syntax. Blocks become
   plain HTML with `md-*` classes. A `::: hero` block is taken out of the page
   and stored in the page's frontmatter as `hero`, with its reading time
   counted.
2. **VitePress compiles the HTML as a Vue template.** That is what lets a
   ```` ```preview ```` block contain `<UiButton>`: the real kit component is
   rendered into the page. Related cards use `<DocSpot>` the same way.
3. **The theme** (`.vitepress/theme/design-blocks/`) styles the blocks
   (`blocks.css`), shows the hero above the page (`DocHero.vue`, in the
   layout's `doc-before` slot), and runs `enhance.js` after each page loads
   to add behaviour. Without JavaScript every block still reads correctly.

## Files

| File in this repo | Goes to | What it does |
| --- | --- | --- |
| `.vitepress/design-blocks/plugin.js` | same | The markdown-it plugin. Registers the block, fence, inline and image rules, and the hero and sources passes. |
| `.vitepress/design-blocks/blocks.js` | same | What each block renders. |
| `.vitepress/design-blocks/code-theme.js` | same | The code blocks' syntax colors, the same as the homepage's. |
| `.vitepress/design-blocks/hero.js` | same | Reads `::: hero`, counts reading time. |
| `.vitepress/design-blocks/sources.js` | same | Citations: `[^id]` and the Sources list. |
| `.vitepress/design-blocks/pages.js` | same | Looks up a page's title, description and spot for related cards, from its Markdown file. |
| `.vitepress/design-blocks/util.js`, `color.js` | same | Shared helpers. `color.js` is also used in the browser. |
| `.vitepress/glossary.js` | same | Terms for `[[term]]`. Add terms here. |
| `.vitepress/theme/design-blocks/install.js` | same | `installDesignBlocks()` and `useDesignBlocks()`, used by the theme. |
| `.vitepress/theme/design-blocks/enhance.js` | same | Browser behaviour for the blocks. |
| `.vitepress/theme/design-blocks/blocks.css` | same | Block styles, from the app's tokens only. Also sets VitePress's link and text colors. |
| `.vitepress/theme/design-blocks/DocHero.vue` | same | The page hero. |
| `.vitepress/theme/design-blocks/DocSpot.vue` | same | Inlines a spot illustration from `src/assets/illustrations/spot`. |
| `examples/*.md`, `examples/img/` | same (optional) | Four example pages using every block. |

## Steps

### 1. Copy the files

From the root of `cautious-lamp`:

```bash
cp -R ../design-site-elevation/app/frontend/docs/. frontend/docs/
```

Leave out `examples/` if you don't want the example pages on the site yet.

### 2. Wire it in

```bash
git apply ../design-site-elevation/app/vitepress-wiring.patch
```

The patch makes three small edits. If it doesn't apply (the files have
changed since), make them by hand:

**`.vitepress/config.js`**: run the plugin on every page.

```js
import codeTheme from './design-blocks/code-theme.js'
import { designBlocks } from './design-blocks/plugin.js'
import { pagesFrom } from './design-blocks/pages.js'
import glossary from './glossary.js'

const base = '/guidelines/'
const docsDir = fileURLToPath(new URL('..', import.meta.url))

export default defineConfig({
  base,
  markdown: {
    theme: codeTheme,                           // dark code blocks, as in the app
    config: (md) => {
      md.use(designBlocks, {
        base,                                   // added to site links inside blocks
        glossary,                               // for [[term]]
        resolvePage: pagesFrom(docsDir, { base }), // for ::: related cards
      })
    },
  },
  // …the rest as it is
})
```

**`.vitepress/theme/index.js`**: load the tokens and the block styles, and
register the components pages can use.

```js
import '../../../src/styles/tokens.css'
import { installDesignBlocks } from './design-blocks/install.js'
import AppIcon from '../../../src/components/ui/AppIcon.vue'
import UiButton from '../../../src/components/ui/UiButton.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router }) {
    installDesignBlocks(app, { AppIcon, UiButton }) // first: pages also render at build time
    if (typeof window === 'undefined') return
    // …the rest as it is
  },
}
```

`tokens.css` is the app's own token file: the blocks use only its `--tc-*`
and `--app-*` variables, so they follow the site's light and dark themes.

**`.vitepress/theme/Layout.vue`**: show the hero, and run the block scripts.

```vue
<script setup>
import { useDesignBlocks } from './design-blocks/install.js'
import DocHero from './design-blocks/DocHero.vue'
useDesignBlocks()
// …
</script>

<template>
  <DefaultLayout v-if="!isEmbedded">
    <template #doc-before><DocHero /></template>
  </DefaultLayout>
  <!-- … -->
</template>
```

### 3. Build

```bash
npm run docs:build --workspace=frontend
```

(or `npx vitepress build docs` in `frontend/`). Open
`/guidelines/examples/colors.html` to check.

## Options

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

## Using more kit components in previews

Previews compile as Vue, so any component registered in step 2 can be used.
Add more to the `installDesignBlocks(app, { … })` call, importing each
`.vue` file directly. Don't import the kit's `index.js` whole: `PageHero`
and a few others depend on the app's router, which VitePress doesn't have.

The kit's components use Tailwind's `@apply`; the VitePress build picks up
the app's PostCSS config, so they compile as they do in the app (checked
with `UiButton`).

## Things to know

- **Existing pages don't change**, except that VitePress's `::: tip`,
  `::: info`, `::: warning` and `::: danger` now render as the site's
  callouts. `::: details`, `::: code-group`, `::: raw` and `::: v-pre` are
  untouched.
- **The hero replaces the page's `# Title`.** A `# heading` straight after
  `::: hero` becomes the hero's title (unless the hero sets one) and is not
  shown twice. Pages without `::: hero` look as they do today.
- **Spot illustrations** are inlined from `frontend/src/assets/illustrations/spot`,
  named `folder/name` (`foundations/colors`), and only the ones a page uses
  are loaded.
- **Checklists** save to the reader's browser (`localStorage`), per page.
  The code-tabs language choice is saved site-wide.
- **The embedded view** (`?embedded=true`) shows the page without the hero,
  as it does today without a sidebar.
- **The app's in-app Markdown viewer** (`MarkdownViewer.vue`, built on
  `marked`) does not get these blocks. This drop is VitePress only, as
  agreed; pages meant to use the blocks should be read on the VitePress site.

## Tests

```bash
npm test
```

runs the plugin over the four example pages with plain markdown-it and
checks the HTML for every block. Run it after changing the plugin.
