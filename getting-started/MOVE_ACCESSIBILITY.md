# Move Accessibility to Getting started

The Accessibility page moves out of **Guidelines** and into **Getting started →
Foundations**, first in the list.

| | Now | After |
| --- | --- | --- |
| Menu | Guidelines → Foundations | Getting started → Foundations |
| Address in the app | `/guidelines/accessibility` | `/getting-started/foundations/accessibility` |

Do this after the [Getting started](README.md) and
[Guidelines](../guidelines/README.md) sections. The HCD section's own
Accessibility page, `/hcd/accessibility`, is [being removed](../removals/README.md).
Keep its text file, `frontend/public/docs/hcd/accessibility.md`: this page shows it.

## In the app

All paths are in `frontend/src/`.

**1. Add the page**, `views/FoundationsAccessibility.vue`:

```vue
<template>
  <GuidanceDocPage
    eyebrow="Foundations"
    title="Accessibility"
    lead="Guidelines and best practices for creating accessible, inclusive experiences that work for everyone."
    spot="foundations/accessibility"
    doc-path="/hcd/accessibility"
  />
</template>

<script setup>
import GuidanceDocPage from '../components/GuidanceDocPage.vue';
</script>
```

Use `/hcd/accessibility` for `doc-path`, as shown. It's the text the page shows
today. With `/accessibility`, the title appears twice.

**2. Add its address, and send the old one to it**, in `main.js`. The redirect
must come before the `/guidelines/:pathMatch(.*)*` route:

```js
{
  path: '/getting-started/foundations/accessibility',
  component: () => import('./views/FoundationsAccessibility.vue'),
},
{
  path: '/guidelines/accessibility',
  redirect: '/getting-started/foundations/accessibility',
},
```

**3. Update the lists:**

| File | Change |
| --- | --- |
| `components/DocumentationDrawer.vue` | Move the Accessibility line from `foundations` to the top of `gettingStartedFoundations`, with the new address. |
| `views/Guidelines.vue` | Remove Accessibility from `foundations`. |
| `data/foundations.js` | Add it first, with `spot: 'foundations/accessibility'`. This puts it on the Getting started page and in "More foundations". |
| `router/searchIndex.js` | Change the address, and the category to `Getting started`. |

**4. Five foundations become six:**

- `views/GettingStarted.vue`: "Five foundations to design by" becomes "Six".
- `components/getting-started/MoreFoundations.vue`: change `lg:grid-cols-4` to
  `lg:grid-cols-5`, so the cards stay in one row.

## On the documentation site

In `frontend/docs/.vitepress/config.js`, move the Accessibility line from the
**Foundations** group to **Getting Started**, after Design Principles. The
breadcrumbs follow the menu.

Leave the file and its address (`/guidelines/accessibility`) alone. Every page
on that site is under `/guidelines/`, and other pages link to it.

## Until the two sites are joined

The new layout ([board](../guidelines/artboards/accessibility.png)) is only on
the documentation site. The app can't show Markdown blocks yet, so its page
keeps today's text and look in the new place.

## Check

- `/guidelines/accessibility` in the app opens the new address.
- Accessibility is in the Getting started menu, and not in Guidelines.
- Search finds it once, under Getting started. Until HCD's own page is
  removed, it finds that one too.

These steps were tried on a clean copy with jobs 1, 11 and the Guidelines
section applied: all 671 tests and both builds pass.
