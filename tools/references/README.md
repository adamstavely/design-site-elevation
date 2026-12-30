# Tool references: JAWS, Penpot and units

A new layout for the three reference pages in Tools, as finished code, with the chosen
design boards. The pages are Markdown, and the interactive parts are Vue components.

**The design is what's new. The words are a starting point.** Put your own content in
the same blocks: see [Put your content in](#put-your-content-in).

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with everything up to
[Components](../../components/README.md) applied, in the order the
[main README](../../README.md) lists.

## The pages

They're on the guidance site:

| Page | Address | Board |
| --- | --- | --- |
| JAWS commands | `/guidelines/tools/references/jaws-commands` | [Board](artboards/jaws-commands.png) |
| Penpot for beginners | `/guidelines/tools/references/penpot-for-beginners` | [Board](artboards/penpot-for-beginners.png) |
| Units of measure | `/guidelines/tools/references/units-of-measure` | [Board](artboards/units-of-measure.png) |

**The app has its own copies**, at `/tools/references/…`, from `frontend/public/docs/tools/references`.
They keep the old layout, because the app's Markdown viewer doesn't know these blocks. Don't
copy the new files there. To show the new pages from the app, link to the addresses above.

**Where a board and the code differ, follow the code.** Differences you'll see:

- The menu, breadcrumbs, sources and next page look the way they do on the rest of the guidance site.
- On Units of measure, "Make it work for everyone" is the same list every page has. The board shows four cards.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/references/frontend .
```

This replaces the three pages. Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/tools/references/wiring.patch
```

This adds the new blocks, nine icons, and the pages' names in the menus.

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

```bash
npm run docs:build --prefix frontend
```

**4. Look at it:**

```bash
npm run docs:dev --prefix frontend
```

There are no new packages.

## Put your content in

The pages are in `frontend/docs/tools/references`. Edit the text between the `:::` lines, and
keep the sections in the same order.

| Page | Section | What to edit |
| --- | --- | --- |
| **JAWS** | Find a command | The `::: commands` list, below |
| | Reading and typing | `::: cards 2 beside`. Text after `---` goes across the bottom of the card |
| | Before you start | `::: rows` |
| **Penpot** | Anatomy of the workspace | The numbered list under the picture. Keep the numbers in the picture's order |
| | Make your first card | `::: story grid`. Each step is a title, a picture and a line of text |
| | Use it with this site | `::: rows`, with links |
| **Units** | The unit tables | Ordinary Markdown tables |
| | Turn px into rem | Nothing to edit. The text inside `<PxToRem>` is the note under it |
| **All three** | Make it work for everyone | `::: everyone`, three to five things to do |
| | Sources | `[^name]` in the text, and the source at the end of the file |

### The list of commands

```markdown
::: commands Find a command, such as “heading” | Desktop | Laptop
### Read
- Read the page title | Insert T | Caps Lock T
- Stop | Ctrl
:::
```

- The first line is the hint in the search box, then the two layouts.
- Each `###` is a group.
- Each line is what it does, then the keys for each layout. Give the keys once if both layouts use the same ones.
- Put a space between keys. `Caps Lock` and `Num Pad +` count as one key. `then`, `to` and `or` show as plain words.

Search, the layout switch and the count for screen readers work by themselves.

### The pictures

Each is a component, on a line of its own. Their words are inside the file.

| Component | What it draws |
| --- | --- |
| `<KeysOnPage />` | A page, with the key that jumps to each part |
| `<CommandAnatomy />` | A JAWS command and what it opens |
| `<PenpotWorkspace />` | The Penpot screen, with its six parts numbered |
| `<PenpotStep step="board" />` | One step of the first card: `board`, `shapes`, `layout`, `component` or `link` |
| `<SizeAnatomy />` | A CSS size, with its number and unit |
| `<PxToRem>` | A converter that works both ways |

They're in `frontend/docs/.vitepress/theme/design-blocks/demos`.

**To use an icon that isn't there yet,** add it to `frontend/src/components/ui/icons.js`. A
name that isn't in that file shows as an empty square. A test checks these three pages, and the other new ones.

Every block is listed in `frontend/docs/README.md`.
