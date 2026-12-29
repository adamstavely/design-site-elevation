# Proposal: easier to read data viz pages

**Not approved yet. Don't build from this folder.**

The guidance pages are long and mostly text. These two are rewritten with the
[Markdown blocks](../../docs/BLOCKS.md) in this repo. No new blocks were needed.

| Page | Words on the page now | Words in the redesign | |
| --- | --- | --- | --- |
| Dashboard patterns | 3,086 | 762 | [Picture](screenshots/dashboard-patterns.png) |
| Dashboard design process | 1,261 | 606 | [Picture](screenshots/dashboard-design.png) |

Collapsed text isn't counted.

**The "in detail" sections on Dashboard patterns are replaced** by [one table for each section](../dashboard-patterns/README.md),
which is ready to build. The rest of this proposal isn't approved.

## What changed

- **Dashboard patterns:** starts with "What are you deciding?", which links to the right group. The cheatsheet
  moves from the end to the top. Each pattern is one line in a table, and its full original description is in a
  "in detail" section that opens under the table.
- **Dashboard design process:** each stage is one short instruction with its picture. The questions for stage 0,
  and most of the general guidelines, become checklists people can tick.
- **Related pages** move from the bottom of the page to the right side nav, under "On this page".

The pictures show the pages in the app: its header, side nav and page hero stay exactly as they are.

## Before this can ship

The pictures show three things the Markdown here doesn't do yet:

- **Related in the right side nav.** It needs a small addition to the page layout.
- **Tables** in the app's own table style (`UiTable`).
- **"In detail" sections** in the same style as the question and answer block.

These blocks only work on the VitePress guidance site. The data viz pages are shown by the app's own Markdown
viewer today, so they would move to the guidance site: add them to its sidebar, and point the cards on
`/data-viz` and the app's search at the new addresses. The Types and Tradeoffs pages would move with them.
