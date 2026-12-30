# Overview pages

Every section's overview page follows the layout of the
[Guidelines overview](../guidelines/artboards/guidelines-overview.png). The
finished version is [`guidelines/frontend/docs/index.md`](../guidelines/frontend/docs/index.md).

The other nine are in their own section's folder. **Getting started keeps its own design.**

![The Guidelines overview page](../guidelines/artboards/guidelines-overview.png)

## The layout, top to bottom

1. **Hero.** The rounded blue box with the grid: a short line above, the
   section's name, one or two sentences and its illustration. A main action, such
   as "Request review", goes here.
2. **Find it from the picture.** A drawing of something people in this section
   work on, on a grid panel, with numbered markers. Beside it, a numbered list:
   what each part is, then links to its pages.
3. **In this section.** Every page, A to Z. Names only, in three columns. With six pages or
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
- **Leave out pages that are being removed.** See [Pages to remove](REMOVE_PAGES.md).
- **On small screens,** the list goes under the picture, and A to Z becomes one
  column.
- **No inline styles.** Use the shared components and the style guide's tokens.

## What to build it with

| Part | Markdown pages | Vue pages |
| --- | --- | --- |
| The whole page | | `OverviewPage`, which puts these together |
| Hero | `::: hero` | `PageHeroPanel` |
| Picture and numbered list | `::: annotated` | `PictureWindow` and `PictureMark` for the picture, `OverviewParts` for the list |
| In this section | `::: page-list` | `OverviewIndex`, or `OverviewCard` with six pages or fewer |
| Related sections | `::: related` | `UiCard` in a `PageSection` |

Guidelines is a Markdown page. The other section overviews are Vue pages in
`frontend/src/views/`, and share the components in `components/overview/`.

**To add a page to a section,** add it to `pages` in that section's view. If it belongs in the picture's list, add its
title to `parts` too. A title in `parts` that isn't in `pages` stops the page from rendering, so a typo can't go unnoticed.
