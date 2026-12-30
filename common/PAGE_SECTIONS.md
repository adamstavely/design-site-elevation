# Sections every guide shares

**These are already on the pages.** There's nothing to add. This is for writing a new page, or changing one.

| Section | Which pages | Where it goes |
| --- | --- | --- |
| Make it work for everyone | Every page of guidance | Just before the checklist, or before Sources if there isn't one |
| Anatomy of a … | Pages about something you can draw and point at | Near the top, unless people have to choose a kind first |
| Sources | Pages that use published work | Last. Only one on a page |

## Make it work for everyone

![The section on the Data display page](images/make-it-work-for-everyone.png)

There's one design, built two ways:

| Where | Use |
| --- | --- |
| Any Markdown page | The `everyone` block |
| Vue pages in the app | The `EveryoneSection` component |

In Markdown, use the `everyone` block, just before the checklist (or
before Sources if there isn't one):

```markdown
## Make it work for everyone

::: everyone
- {volume-2} Name the table | A caption says what it is before the first row
- {keyboard} Scroll it without a mouse | People need to be able to Tab to a box that scrolls
- {hand} Say which row a button is for | “Edit Harbor market”, not ten buttons called “Edit”
:::
```

In Vue, use `EveryoneSection`. It has the title built in:

```vue
<EveryoneSection :items="everyone" />
```

- Three to five things to do
- Say what's special about this page, not rules that belong on every page
- Code or a table can go under the block

Tests in `frontend/tests/guideBlocks.test.js` and `everyoneBlock.test.js` fail if a
Markdown guide leaves the section out, renames it or builds it another way.

**Pages without it, on purpose:** Accessibility, Color contrast, Focus, Flashing, and Keyboard and gestures. Each one
is all about this already. Overview pages don't have it either.

## Anatomy of a …

![The Anatomy of a chart section](images/anatomy-of-a-chart.png)

In Markdown, on the guidelines site or in the app's Data viz guides:

```markdown
## Anatomy of a chart

::: annotated A line chart. Online rises, phone falls
<ChartAnatomy />

1. Title: Says what the chart shows, not only what it's about.
2. Unit: What's being counted, and how often.
:::
```

- The words after `annotated` name the picture for people who can't see it. In
  the app, they're its whole description, so say what it shows
- Pictures are Vue components. On the guidelines site they're in
  `.vitepress/theme/design-blocks/demos/`. In the app, add them to `PICTURES`
  in `MarkdownViewer.vue`
- Vue pages in the app use `AnnotatedScreen`

Tests in `guideBlocks.test.js` and `everyoneBlock.test.js` fail if one of these
Markdown pages loses its section.

**Pages without one, on purpose:** pages about a choice, a process or a set of rules, like Research methods or Flashing.
There's nothing to label.

## Sources

Anything taken from published work has a numbered citation that links to Sources. In Markdown that's `[^name]`. In Vue it's
`UiCite` and `PageSources`, with the sources in `src/data/sources.js`.
