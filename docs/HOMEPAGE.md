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
| Hero | The animation replaces the compass illustration. No Search button (search is in the top bar). The light blue and the grid run behind the whole hero, words included, then fade out behind the next section. |
| Start with the foundations | Removed. |
| Made for how you work | Moves up to second. The three cards become a picker: choose a role on the left, see its illustration, three tools and a button on the right. |
| What you see is what you build | One card built around a live button. Variant, size and loading controls change the button, its code and the tokens listed. The button's measurements are drawn around it. The three steps run along the bottom. Removed: the color note, the extra status labels and the "Read the guide" link. |
| Popular tools | Same six tools. Each card shows a sample of what the tool makes instead of an illustration. |
| Go further | Same four links, as a 2×2 of cards beside a large compass. The hero's blue and grid fade back in behind them, so the page ends the way it starts. A "Made with love" line closes the page. |

The role picker is a set of tabs: arrow keys move between roles.

### Building the new sections

- **Use the real button.** The design draws its own. In the app, use
  `UiButton`, so the demo can't drift from the component. The measurements shown
  are its real ones: 44px tall with 20px sides (`md`), 32px with 14px (`sm`).
- **Fix the description.** Today's homepage says the button comes in three
  sizes. It has two.
- **Tool results are samples.** The contrast score, APCA value, color scale and
  the rest are fixed pictures, not live output.
- **Footer fade.** It is the hero's fade turned upside down: same blue, same
  grid, same 385px. The grid doesn't show through the compass.
- **Small screens.** Below 900px the compass moves under the links instead of
  beside them. Below 700px the button shows only its padding and height.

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
