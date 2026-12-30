# Review

The Review overview page, in the app. The other pages in this section don't change.

**Do [Design assets](../design-assets/README.md) first.** The [main guide](../README.md) has the full order.

## The page

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Review | `/review` | [Board](artboards/overview.png) | `Review.vue` |

**Where a board and the code differ, follow the code.**

"Request review" still opens the same dialog.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the page, and adds a test that checks every section’s overview.

```bash
cp -R ../design-site-elevation/review/frontend .
```

**2. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**3. Look at it.** Then open `/review`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

To add a page to this section, add it to `pages` in `Review.vue`. [How overview pages work](../common/OVERVIEW_PAGES.md).
