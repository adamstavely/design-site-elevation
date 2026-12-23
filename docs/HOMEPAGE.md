# The new homepage

![The new homepage](../artboards/png/Home.png)

Open [`artboards/html/Home.html`](../artboards/html/Home.html) in a browser to
see it live, or [`Home-dark.png`](../artboards/png/Home-dark.png) for dark mode.

The homepage is part of the Vue app (`frontend/src/views/Home.vue`), not the
VitePress site. **The page itself is a design, not code yet.** The hero
animation is finished code.

## What changes from today's page

In order, top to bottom:

| Section | Change |
| --- | --- |
| Hero | The animation replaces the compass illustration. No Search button (search is in the top bar). The grid runs behind the whole hero, words included. |
| Start with the foundations | Removed. |
| Made for how you work | Moves up to second. The three cards become a picker: choose a role on the left, see its illustration, three tools and a button on the right. |
| What you see is what you build | **No change.** Exactly as it is today. |
| Popular tools, Go further | Same content, in the new style. |

The role picker is a set of tabs: arrow keys move between roles.

## The hero animation

Blank, tokens, the whole kit, a finished screen, the compass. It takes 7.4
seconds, plays once, then rests on the compass.

To watch it on its own, open
[`animation/hero-compass.html`](../animation/hero-compass.html).

### Use it

Copy `app/frontend/src/components/home/` to the same place in the app:

```bash
cp -R ../design-site-elevation/app/frontend/src/components/home frontend/src/components/
```

```vue
<script setup>
import HeroCompass from '../components/home/HeroCompass.vue'
</script>

<template>
  <HeroCompass />
</template>
```

It fills its container, up to 380px wide. It has no dependencies beyond Vue,
and also works on a VitePress page.

| File | What it does |
| --- | --- |
| `HeroCompass.vue` | The component: the picture, the Skip / Replay button, and the colors. |
| `hero-compass.js` | The drawing and timing, in plain JavaScript. |

### Good to know

- **Reduced motion.** People who ask their device for less motion see the
  finished compass straight away, with no button.
- **Light and dark.** Colors are `light-dark()` pairs, like the app's tokens, so
  it follows the site's theme switch.
- **Background.** The holes in the letter A are filled with the hero's
  background color. If that changes, change `--hc-paper` to match.
- **Screen readers.** The picture is hidden, because the headline already
  says it. The button is not.
- **Changing it.** When each piece appears and moves is set in
  `PARTS` in `hero-compass.js`. After a change, run `npm run animation` to rebuild the demo.
