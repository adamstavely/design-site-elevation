# Handoff: elevating the design system site

The guidance pages read as one long column of text: headings, bullets and
the odd table. The index pages already have heroes, spot illustrations and
cards; the pages people actually read don't. This work brings the pages up
to the same level, **without changing how they're written**: authors still
write Markdown, and a handful of new blocks do the design work.

The boards are in [`artboards/png`](artboards/png), numbered as on the canvas.

> **The boards were drawn before the work was aligned with the style guide.** Their
> heroes and layouts are current. For colors, type, buttons and corners below the
> hero, match [`docs/screenshots`](docs/screenshots) and [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md).

## The boards

### 1 · Guideline page, elevated (Colors)
`Main.png`. One page with every idea applied, as a target to aim at.

- **Hero.** The blue panel with the blueprint grid layered on it (not swapped
  for it), eyebrow, title, one-line description, status and standard chips,
  last updated, owner, and the reading time with a stopwatch icon. The spot
  illustration sits on the right. It is a Markdown block (`::: hero`), so
  every page can have one with no Vue.
- **Key points** right under the hero: the three things to remember.
- **Live tokens.** Swatches and token tables read their values from the CSS
  at runtime, so they can never drift from the tokens again (today's Colors
  page still lists retired indigo hex codes). Contrast is computed, in both
  themes, and marked pass / large text only / fail.
- **Do and don't** as paired cards with ✓ and ✕ marks, not only colour.
- **Sources.** Citations become numbered superscripts and a Sources list.
- **Related** cards with each page's own spot illustration.

### 2, 2b, 2c · Markdown blocks
`Blocks.png`, `Blocks2.png`, `Blocks3.png`. Each block shows what the writer
types on the left and what readers get on the right. The full syntax is in
[`docs/BLOCKS.md`](docs/BLOCKS.md).

- **2:** callouts, do / don't, steps, key points, swatches, token tables,
  live preview, captioned figures.
- **2b:** checklist (saved per browser), questions and answers (elevated:
  numbered Q marks, topics, expand all, "was this helpful", deep links, an
  "ask" link), which-one-to-use, keyboard table, related cards, glossary
  terms, badges, downloads.
- **2c:** anatomy (numbered outlines drawn on the real component), code tabs
  synced across the site, before / after slider, in the wild, migration
  diff, motion example, contrast checker, citations.

### 3 · Component page, elevated (Button)
`Component.png`. How a component page comes together: hero with version,
tabs for Overview / Code / Accessibility / Changelog, a "Try it" playground
with the real component in both themes, when to use it (and what to use
instead), variants, anatomy, and writing guidance as do / don't.

### 4 · Site chrome and small delights
`Chrome.png`. Polish in the site's shell rather than the page body: a
command palette for search, copy buttons that confirm, linkable headings,
"what's new since your last visit" dots, cards that respond to hover and
focus, and a keyboard shortcuts sheet. **Not in this code drop**: these are
proposals for later, and touch the theme rather than Markdown.

### 5a, 5b, 5c · Example pages
`ExTabs.png`, `ExEmpty.png`, `ExContrast.png`. Real pages written with the
blocks, to show the rhythm of a whole page. The same pages, written in the
new Markdown, are in `app/frontend/docs/examples/`, and their real builds
are in `docs/screenshots/`.

### 6 · Homepage
`Home.png`, `Home-dark.png`, and live in `artboards/html/Home.html`. The
homepage in the same style as the illustrations, with a hero that builds
itself: the kit appears piece by piece, lines up as a finished screen, and
the screen becomes the compass rose. Further down are a live button with its
code, tool cards that show sample results, and an ending that mirrors the hero.
It is finished code. What changes from
today's page, and how to add it to the app, is in [`docs/HOMEPAGE.md`](docs/HOMEPAGE.md).

## Design decisions

- **Markdown first.** Every idea had to be writable in Markdown by someone
  who doesn't know Vue. Where a block needs data (page titles for related
  cards, glossary definitions), it comes from the site, not the writer.
- **Tokens only.** Below the hero, all styling uses the app's `--tc-*` and `--app-*` tokens,
  so the blocks follow light and dark and any future reskin with no changes.
  `--app-font-display` is used for the hero title where it exists (the
  reskin branch adds it) and falls back to the sans font.
- **Works without JavaScript.** Blocks are rendered at build time. Scripts
  only add behaviour: copy buttons, tabs, saved checklists, the slider, live
  token values. Without them every block still reads correctly.
- **Accessible by default.** Real tabs, buttons and details elements;
  keyboard support; ✓ / ✕ marks and words alongside colour; motion paused
  for people who ask for reduced motion; decorative art hidden from screen
  readers.
- **Old pages keep working.** VitePress's own `::: tip`, `::: info`,
  `::: warning` and `::: danger` render as the new callouts, so existing pages
  pick up the new look with no edits. Other VitePress containers
  (`::: details`, `::: code-group`) are untouched.

## What the boards show that the code doesn't (yet)

- Board 4 (site chrome), and board 3's playground controls and page tabs.
- Real product screenshots for "In the wild" and "Before and after": the
  example pages use placeholders (`[Product]`, `[date]`, `[size]`).
- Real Figma links for downloads.
