# The Data viz guides' new layout

The five Data viz guides now have the same layout as the rest of the guidance:
the blue hero, "On this page", and Related in a light gray box.

**The four dashboard guides have new pages since then.** Do these steps first, then
[The dashboard guides](../dashboard-guides/README.md).

![The Dashboard design tradeoffs page](screenshots/dashboard-design-tradeoffs.png)

## Do these first

1. [The page not found page](../not-found/README.md)
2. Every step through [Anatomy of](../anatomy-of/README.md)

This changes some of the same files, and comes last. **If you copy an earlier
folder again later, do these steps again.**

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it and any other changes committed.

**1. Update the pages:**

```bash
git apply --3way ../design-site-elevation/data-viz-guides/wiring.patch
```

**2. Copy the tests:**

```bash
cp -R ../design-site-elevation/data-viz-guides/frontend .
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

There are no new packages.

## What changed

| Part | Now |
| --- | --- |
| Hero | The blue box with the grid. It uses `PageHeroPanel`, like Getting started. Its text is shorter |
| Side nav | "On this page" lists the main sections only, and stays in view as you scroll |
| Related | Four links in the light gray box. On the charts page, they replace "Next steps" |
| Sources | One section, at the bottom. The source block at the top is gone. Sources says which page each guide is adapted from. It was called "References" on four pages |

**The Laws of UX pages change too.** Their side nav was meant to stay in view as you
scroll, but didn't. Now it does.

## How to add Related to a guide

Put this at the end of the Markdown file:

```markdown
::: related aside
- [Dashboard patterns](/data-viz/dashboard-patterns)
- [Chart builder](/tools/chart-builder)
:::
```

A guide gets this layout when it has a hero, which is set in
`foundationHeroCards` in `MarkdownViewer.vue`.
