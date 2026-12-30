# Design assets

The Design assets overview page, in the app. The other pages in this section don't change.

**Do [Design tokens](../design-tokens/README.md) first.** The [main guide](../README.md) has the full order.

## The page

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Design assets | `/design-assets` | [Board](artboards/overview.png) | `DesignAssets.vue` |

**Where a board and the code differ, follow the code.**

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the page.

```bash
cp -R ../design-site-elevation/design-assets/frontend .
```

**2. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**3. Look at it.** Then open `/design-assets`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

To add a page to this section, add it to `pages` in `DesignAssets.vue`. [How overview pages work](../common/OVERVIEW_PAGES.md).
