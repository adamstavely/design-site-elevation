# Overview pages

Every section's overview page follows the layout of the
[Guidelines overview](../guidelines/artboards/guidelines-overview.png). The
finished version is [`guidelines/frontend/docs/index.md`](../guidelines/frontend/docs/index.md).

This is the pattern only. Boards and code for the other sections will be added
as each one is chosen. **Getting started keeps its own design.**

![The Guidelines overview page](../guidelines/artboards/guidelines-overview.png)

## The layout, top to bottom

1. **Hero.** The rounded blue box with the grid: a short line above, the
   section's name, one or two sentences and its illustration. A main action, such
   as "Request review", goes here.
2. **Find it from the picture.** A drawing of something people in this section
   work on, on a grid panel, with numbered markers. Beside it, a numbered list:
   what each part is, then links to its pages.
3. **Every page, A to Z.** Names only, in three columns. With six pages or
   fewer, use cards with a sentence each instead.
4. **Anything only this section has,** such as the live patterns library. Skip
   this if there's nothing.
5. **Beyond these pages.** Up to four cards for related sections. A second row is
   fine if it has its own heading, like "Building with design systems".

## Rules

- **Draw the section's own subject.** Guidelines uses an app screen. Tokens
  could use a card, and Data viz a dashboard.
- **Use four to eight markers.** Number them in the same order as the list.
- **The list has to work without the picture.** It carries every link; the
  markers aren't links.
- **A to Z lists every page in the section,** including any that don't fit the
  picture.
- **Leave out pages that are being removed.** See [removals](../removals/README.md).
- **On small screens,** the list goes under the picture, and A to Z becomes one
  column.
- **No inline styles.** Use the shared components and the style guide's tokens.

## What to build it with

| Part | Markdown pages | Vue pages |
| --- | --- | --- |
| Hero | `::: hero` | `PageHero` |
| Picture and numbered list | `::: annotated` | `UiGridPanel` for the panel. The markers and list need a new shared component. |
| A to Z | `::: page-list` | Needs a new shared component. |
| Related sections | `::: related` | `UiCard` in a `PageSection` |

Guidelines is a Markdown page. The other section overviews are Vue pages in
`frontend/src/views/`, so build the two new components once and share them.
