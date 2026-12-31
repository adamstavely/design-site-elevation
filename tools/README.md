# Tools

The Tools overview and the Plain-language checker in the app, three reference pages on the guidance site, and work on some of
the other tools.

**Do [Data visualization](../data-viz/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

| Page | Address | Board |
| --- | --- | --- |
| Tools overview, in the app | `/tools` | [Board](artboards/overview.png) |
| Plain-language checker, in the app | `/tools/plain-language` | [Board](artboards/plain-language-checker.png) |
| JAWS commands | `/guidelines/tools/references/jaws-commands` | [Board](artboards/jaws-commands.png) |
| Penpot for beginners | `/guidelines/tools/references/penpot-for-beginners` | [Board](artboards/penpot-for-beginners.png) |
| Units of measure | `/guidelines/tools/references/units-of-measure` | [Board](artboards/units-of-measure.png) |

**Where a board and the code differ, follow the code.**

**The app has its own copies of the three references**, at `/tools/references/…`. They keep the old layout, because
the app's Markdown viewer doesn't know these blocks. To show the new pages from the app, link to the addresses above.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the overview and the three references, and adds the checker and the pictures.

```bash
cp -R ../design-site-elevation/tools/frontend .
```

**2. Connect them.** This adds the checker to the menus and search, and changes the references' names in the menus.

```bash
git apply --3way ../design-site-elevation/tools/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** It's at `http://localhost:5175/guidelines/tools/references/jaws-commands`:

```bash
npm run docs:dev --prefix frontend
```

The overview and the checker are in the app, at `/tools` and `/tools/plain-language`.

## Change what the checker looks for

The rules are data, in `frontend/src/utils/plainLanguage.js`:

| To change | Edit |
| --- | --- |
| Words to swap, such as "utilize" for "use" | `SWAPS`, one line each |
| Any other wording rule | `PHRASES` |
| Short forms that don't need spelling out | `KNOWN_SHORT_FORMS` |
| The limits: grade 8, and 25 words in a sentence | `TARGET_GRADE` and `MAX_SENTENCE` |

**Check the word list and the two limits before you publish.** Your guidance gives the rules, but most of the words, and both
limits, are a starting point. Every rule links to the page it comes from.

The checker runs in the browser. Nothing people type is sent or saved. It matches words, not meaning, so people can ignore a
rule that's wrong for their text.

## Work on the tools themselves

Each is a pull request of its own, after the steps above:

| Work | What it is | Guide |
| --- | --- | --- |
| Chart colors | Two default colors are too faint. One small patch | [Below](#fix-the-default-chart-colors) |
| Photosensitivity analysis | It misses some flashing today. One patch | [Guide](photosensitivity/README.md) |
| Chart, map, timeline and table tools | A new full-window layout. Boards and a guide, no code yet | [Guide](data-tools-layout/README.md) |
| Gradient generator | The same new layout. Boards and a guide, no code yet | [Guide](gradient-generator/README.md) |
| Toolcraft tools | The page is already in the app. The tools still need building and hosting | [Guide](toolcraft/README.md) |

## Fix the default chart colors

Two of the chart builder's six default colors are too faint on white. They fail the tool's own
contrast check, so a new chart starts with an accessibility issue. This patch darkens them and adds a test.

| Color | Before | After | On white | On dark |
| --- | --- | --- | --- | --- |
| 4, amber | `#f59e0b` | `#d97706` | 2.15:1 → 3.19:1 | 5.34:1 |
| 5, green | `#10b981` | `#059669` | 2.54:1 → 3.77:1 | 4.52:1 |

Charts need at least 3:1. The other four colors already pass in light and dark mode, and don't change.

```bash
git apply --3way ../design-site-elevation/tools/chart-colors.patch
```

```bash
(cd frontend && npx vitest run tests/chartBuilderFunctional.test.js)
```

## Put your content in the references

The words on the three pages are a starting point. The pages are in `frontend/docs/tools/references`. Edit the text between the `:::` lines, and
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
