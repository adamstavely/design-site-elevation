# Dashboard patterns: one table for each section

How to turn the eight sections of the dashboard patterns page into short tables,
so people can compare the 44 patterns without reading long paragraphs.

This is a design to build from: a screenshot of each section, plus the finished
wording, pictures and styles to paste in. The page itself hasn't been changed.

![Data information, as a table with three columns: Pattern, Use it when, and Example.](screenshots/1-data-information.png)

## What changes

| Today | New |
| --- | --- |
| A figure, then a paragraph for each pattern | One table, with everything visible |
| You read each paragraph to find out when to use it | "Use it when" says so in one line |
| No examples of the pattern in use | A small example in every row |

Only the body of each `###` section changes. The page's header, introduction, cheatsheets and
references stay as they are.

The screenshots also show "On this page" and "Related" on the right. Those belong to
[the page redesign proposal](../redesign/README.md), not to this job.

## Before you start

- Work from `main` at `758416f` or later. It has the pattern icons, and the box that lets wide tables scroll on a phone.
- Apply [the style guide](../../docs/STYLE_GUIDE.md) first, so the page matches the screenshots.
- Clone this repo next to `cautious-lamp`, and run the commands from the root of `cautious-lamp`, on a new branch.

There are no new packages or components.

## Steps

**1. Copy the 14 example pictures:**

```bash
cp -R ../design-site-elevation/data-viz/dashboard-patterns/frontend .
```

**2. Add the styles.** Paste [`pattern-table.css`](pattern-table.css) into the `<style scoped>` block of
`frontend/src/components/MarkdownViewer.vue`, after the `.dv-pattern` styles.

**3. Replace each section.** In `frontend/public/docs/data-viz/dashboard-patterns.md`, keep the `###` heading and
delete everything under it, up to the next heading or `---`. Then add the opening line and paste in the table:

| Section | Opening line | Table | Screenshot |
| --- | --- | --- | --- |
| Data information | How much of the data to show, from the most detail to the least. | [`data-information.html`](tables/data-information.html) | [Picture](screenshots/1-data-information.png) |
| Meta information | The context people need to understand and trust the data. | [`meta-information.html`](tables/meta-information.html) | [Picture](screenshots/2-meta-information.png) |
| Visual representations | How to draw the data, from the most detail to the least. | [`visual-representations.html`](tables/visual-representations.html) | [Picture](screenshots/3-visual-representations.png) |
| Interactions | What people can do with the dashboard. | [`interactions.html`](tables/interactions.html) | [Picture](screenshots/4-interactions.png) |
| Screenspace | How to fit the content, from the most concise to the least. | [`screenspace.html`](tables/screenspace.html) | [Picture](screenshots/5-screenspace.png) |
| Structure | How the pages relate to each other. | [`structure.html`](tables/structure.html) | [Picture](screenshots/6-structure.png) |
| Page layout | How widgets are arranged on a page. Layouts can be combined. | [`page-layout.html`](tables/page-layout.html) | [Picture](screenshots/7-page-layout.png) |
| Color | What color is used for. | [`color.html`](tables/color.html) | [Picture](screenshots/8-color.png) |

Leave a blank line before and after each table, and none inside it. A blank line inside would end the table early.

**4. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**5. Look at it**, then open `/data-viz/dashboard-patterns`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

## How a row is built

| Part | What it is |
| --- | --- |
| Pattern | The pattern's icon, its name in bold, and what it is in one line. The icons are already in the app. |
| Use it when | One line. It finishes the sentence "Use it when…". |
| Example | One of four kinds: a picture, a large number with a caption, a short line of text, or a tiny list |

The examples share one made-up story, visits to a help site, so people can see how the patterns differ.

To change the wording, keep each cell to one short sentence. If a pattern needs more, link to the source.

## Checklist

- [ ] All eight sections show a table, and the page has 44 rows
- [ ] No table has a colored bar on its left side
- [ ] Every row shows an icon and an example
- [ ] It looks right in light and dark mode
- [ ] On a phone, the table scrolls sideways and the page doesn't
- [ ] The arrow keys scroll the table when it's focused
- [ ] The "Adapted from" credit is still on the page

## About the wording

The original paragraphs are cut down to one or two lines, so some detail is gone from the page. It's still
in the source, which the page links to. The "Use it when" lines are based on those paragraphs. Where the source
doesn't say when to use a pattern, the line is our reading of it.

## What's in here

| Path | What it is |
| --- | --- |
| `screenshots/` | A picture of each section |
| `tables/` | The finished table for each section, ready to paste |
| `pattern-table.css` | The styles for the tables |
| `frontend/public/svgs/data-viz/examples/` | The example pictures. They follow light and dark mode. |
