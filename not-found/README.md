# Page not found

One new "page not found" page for the app and the guidelines site, as finished
code, with [the chosen design board](artboards/not-found.png).

It says which address doesn't exist, suggests up to three pages with a similar
address, offers six places to start, and lets people report the broken link.

**Updated December 30, 2026:** the picture is now a map with a trail to a question
mark, and the line above the title says "404 Page not found". If you added this page
before then, do step 1 again and skip step 2.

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

## Do these first

Apply it after [the HCD section](../hcd/README.md), and everything that one
needs. It works before or after [the overview pages](../overview-pages/README.md)
and [the page removals](../removals/README.md).

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it and any other changes committed.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/not-found/frontend .
```

This replaces `NotFound.vue`. Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/not-found/wiring.patch
```

This makes small edits to six files:

- the two heroes (`PageHeroPanel.vue` and `DocHero.vue`), so their text can include the address
- the guidelines site's `Layout.vue`, to show the new page
- the feedback page, to open its issue form with the address filled in
- the two lists of components

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** Open an address with a typo, such as `/tools/colour-contrast` in
the app and `/guidelines/colour-contrast` on the guidelines site. Then try one
with no close match, such as `/zzzzzz`.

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

- **New pages are suggested automatically.** The app uses the same list as its
  search box. Titles and descriptions come from `src/router/searchIndex.js`.
- **Admin pages** are only suggested for an admin address, to people who can open them.
- **If nothing is close, there are no suggestions.** A wrong guess is worse than none.

## Before you publish

- **The guidelines site's host must serve `404.html`** for addresses that don't
  exist. The build makes that file.
- **"Report a broken link" on the guidelines site opens the app's feedback page**, so
  people need to be signed in to the app.
- **Some app sections still need switching to this page.** The code here covers
  addresses no section claims. Sections that handle their own addresses, such as
  `/patterns/…` and `/guidelines/…`, still show their own message or an error until
  you apply the rule above to them.

## Verified

- With the earlier sections in place, the frontend tests, the style, icon and
  component checks, and the app and docs builds all pass.
- The steps were tried on a clean copy with the earlier sections applied. Nothing
  new failed. The same four unrelated tests fail there as before, in `phoneShell`,
  `sessionReplay` and `workspaceDetailLateResponses`.
- An automated scan (axe, WCAG 2.2 AA) finds no problems on either page, in light
  and dark, at 1440, 390 and 320px. It hasn't been tested with a screen reader.
