# Page not found

One "page not found" page for the app and the guidance site ([board](artboards/not-found.png)).

It says which address doesn't exist, suggests up to three pages with a similar address, offers six
places to start, and lets people report the broken link.

**Do [Guidelines](../guidelines/README.md) first.** The [main guide](../README.md) has the full order.

## The rule: this is the only 404 page

**Use this page for every address that doesn't exist, anywhere on the site.** That
covers mistyped addresses, broken links, and pages that were moved or removed, in
both the Vue app and the VitePress guidelines site.

- **In the Vue app**, show `src/views/NotFound.vue`.
- **In VitePress**, `DocNotFound.vue` shows automatically for any missing page.
- **Don't design another "not found" page or message.** If a section has its own,
  replace it with this one.

In a Vue page that looks something up from its address, show it when there's no match:

```vue
<NotFound v-if="!item" />
<PageShell v-else>…</PageShell>
```

`NotFound` is a whole page with its own `PageShell`, so don't put it inside another one.
It reads the address itself and needs no props.

This page is only for things that don't exist. If something failed to load, or the
person isn't allowed to see it, say that instead.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces `NotFound.vue` and adds the rest.

```bash
cp -R ../design-site-elevation/not-found/frontend .
```

**2. Connect them.** This shows the page on the guidance site too.

```bash
git apply --3way ../design-site-elevation/not-found/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** Open an address with a typo, such as `/tools/colour-contrast` in the app and `/guidelines/colour-contrast` on the guidance site. Then try one with no close match, such as `/zzzzzz`.

## How it works

| File in `frontend/` | What it does |
| --- | --- |
| `src/views/NotFound.vue` | The app's page |
| `docs/.vitepress/theme/DocNotFound.vue` | The guidelines site's page |
| `src/assets/illustrations/spot/site/off-the-map.svg` | The map. The old picture, `not-found.svg`, stays: other pages use it |
| `src/components/not-found/` | What both show under the hero |
| `src/components/ui/UiPageList.vue` | The list of suggestions. Any page can use it |
| `src/utils/closestPages.js` | Finds the pages most like an address |
| `src/utils/pageSpots.js` | Finds a page's illustration from its address |
| `docs/.vitepress/theme/pages.data.js` | Lists the guidelines site's pages, at build time |

- **New pages are suggested automatically,** from the same list as the app's search box.
- **Admin pages** are only suggested for an admin address, to people who can open them.
- **If nothing is close, there are no suggestions.** A wrong guess is worse than none.

## Before you publish

- **The guidelines site's host must serve `404.html`** for addresses that don't
  exist. The build makes that file.
- **"Report a broken link" on the guidelines site opens the app's feedback page**, so
  people need to be signed in to the app.
- **Some app sections still need switching to this page.** The code here covers
  addresses no section claims. Sections that handle their own addresses, such as
  `/guidelines/…`, still show their own message or an error until
  you apply the rule above to them.
