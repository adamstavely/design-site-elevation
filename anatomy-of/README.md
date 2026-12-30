# Anatomy of

If a page is about something you can draw and point at, it now has a section
called "Anatomy of a …". It's always a picture with numbered parts, and a short
line for each number.

![The Anatomy of a chart section](screenshots/chart.png)

## Do these first

Do every step through [Make it work for everyone](../make-it-work-for-everyone/README.md),
including its Data viz patch. This changes some of the same files, and comes last.

**If you copy an earlier folder again later, do these steps again.**

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/anatomy-of/frontend .
```

**2. Update the app's Markdown pages.** This adds the section to two Data viz
guides, and teaches the app the `annotated` block:

```bash
git apply ../design-site-elevation/anatomy-of/wiring.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

There are no new packages.

## What changed

**New sections, on six pages**

| Page | Section |
| --- | --- |
| Choosing and designing charts | Anatomy of a chart |
| Dashboard patterns | Anatomy of a dashboard |
| Notifications | Anatomy of a message |
| Typography | Anatomy of a page's type. The example code is now under it |
| Recruiting users | Anatomy of an invitation |
| HCD process | Anatomy of a problem statement. It replaces "Write a problem people can solve", with the same words |

**New names, on 13 pages.** The pictures and their parts are the same.

| Page | Was | Now |
| --- | --- | --- |
| Colors | Every color at work | Anatomy of a screen's colors |
| Spacing | Spacing on a real card | Anatomy of a card's spacing |
| CSS grid | One page, three widths | Anatomy of a page at three widths |
| Focus | The ring, up close | Anatomy of a focus ring |
| Metadata | Where it shows up | Anatomy of a page’s title and description |
| Time | Every time on a real card | Anatomy of a card’s dates and times |
| Agent roles | The first screen sets the picture | Anatomy of a first screen |
| Content and microcopy | Every word on one screen | Anatomy of a screen’s words |
| Layout | The frame every page shares | Anatomy of a page’s frame |
| Onboarding to an agent | The first screen | Anatomy of a helper’s first screen |
| When the AI stops | When the AI runs out of time | Anatomy of an answer that ran out of time |
| Building trust | Trust, on one screen | Anatomy of a form people trust |
| Usability | Five qualities, one form | Anatomy of a usable form |

The other pages with this section already had the right name.

The page feedback box at the end of each guide also has a label for screen
readers now.

**Pages without one, on purpose:** pages about a choice, a process or a set of
rules, like Research methods or Flashing. There's nothing to label.

## How to write one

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
- Put it near the top, unless people have to choose a kind first

Tests in `guideBlocks.test.js` and `everyoneBlock.test.js` fail if one of these
Markdown pages loses its section.

**The design boards are older than these names.** Where they differ, follow the code.

**Then do [the Data viz guides' new layout](../data-viz-guides/README.md).**
