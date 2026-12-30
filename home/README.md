# Homepage

The new homepage, in Vue. It replaces one file, `Home.vue`. Everything else is new.

![The new homepage, running in the app](screenshots/light.png)

Also: [dark](screenshots/dark.png) · [tablet](screenshots/tablet.png) · [phone](screenshots/phone.png)

**It needs [Shared parts](../common/README.md).** You can add it any time after that.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces `Home.vue` and adds the rest.

```bash
cp -R ../design-site-elevation/home/frontend .
```

**2. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**3. Look at it.** Then open `/`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- [ ] The compass animation plays once and stops. Skip and Replay work.
- [ ] Each role shows its own picture, three links and a button. Arrow keys move between roles.
- [ ] Variant and Loading change the button and its code together.
- [ ] Dark mode, and a phone-sized window.

## What changes from today's page

| Section | Change |
| --- | --- |
| Hero | The animation replaces the compass illustration. The buttons are the standard ones, not pills. No Search button (search is in the top bar). The light blue and the grid run behind the whole hero, then fade out behind the next section. |
| Start with the foundations | Removed. The pages are still in the side nav. |
| Made for how you work | Moves up to second. The three cards become a picker: choose a role, see its illustration, three links and a button. |
| What you see is what you build | One card around the real button, with controls, measurements, code and tokens. The three steps run along the bottom. The description now says one size, which is what the button has. Removed: the color note, the extra status labels and the "Read the guide" link. |
| Popular tools | Same six tools. Each card shows a sample of what the tool makes. |
| Go further | Same four links, as a 2×2 beside a large compass. The hero's blue and grid fade back in, so the page ends the way it starts. |

## I want to change…

| To change | Edit |
| --- | --- |
| Any role, tool or "Go further" text, link or illustration | `home-content.js` |
| The headline, intro or hero buttons | `HomeHero.vue` |
| Section titles, or their order | `views/Home.vue` |
| The three steps under the button | `HomeButtonDemo.vue` |
| The "Made with love" line | `HomeGoFurther.vue` |
| A color, the grid or the fades | `home.css` |
| When each piece of the animation appears and moves | `PARTS` in `hero-compass.js` |

## Good to know

- **The hero, the blue and grid at each end, and the footer compass keep their
  approved look.** The hero's two buttons are the app's standard buttons. The sections between them follow the style guide.
- **It uses your components**: `UiButton`, `UiPill`, `UiSegmented`, `UiSwitch`,
  `UiLink`, `SpotArt` and `PageSection`. If they are restyled, the homepage follows.
- **The button's measurements are written down, not measured.** They are
  `UiButton`'s own (32px tall with 12px sides). If someone changes
  `UiButton`, a test fails and says which file to update.
- **Links are tested.** A link to a page that isn't in the router, or an
  illustration that doesn't exist, fails the test.
- **Tool samples are drawings**, not live results, so screen readers skip them.
- **Reduced motion.** People who ask their device for less motion see the
  finished compass straight away, with no Skip or Replay.
- **`PageHero` isn't used here** because its picture and background work
  differently. `HomeHero` sets the page title the same way.
- **Large screens only:** the compass is full size from 1400px, smaller
  below that so it doesn't run under the links, and below the links on tablets
  and phones.

## The design

- [Open it in a browser](artboards/home.html), or see it [light](artboards/home.png) and [dark](artboards/home-dark.png).
- [The animation on its own](artboards/hero-compass.html).

The app's version uses the style guide's buttons, type, corners and spacing. **The app's version is the one to match.**
