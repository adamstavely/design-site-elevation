# Add the new homepage

**Do [the style guide](STYLE_GUIDE.md) first.** This page uses the components it updates.

The new homepage is finished Vue code. **Copy it in, look at it, open a pull
request.** One existing file is replaced, nothing else in the app is edited,
and there is nothing to install.

![The new homepage, running in the app](screenshots/homepage-light.png)

Also: [dark](screenshots/homepage-dark.png) ·
[tablet](screenshots/homepage-tablet.png) ·
[phone](screenshots/homepage-phone.png)

## Steps

Run everything from the root of `cautious-lamp`, on a branch that has the style guide patch.

**1. Get this repo**, next to the app:

```bash
git clone https://github.com/adamstavely/design-site-elevation ../design-site-elevation
```

**2. Copy the homepage in:**

```bash
cp -R ../design-site-elevation/app/frontend/src ../design-site-elevation/app/frontend/tests frontend/
```

`git status` should now show one changed file, `frontend/src/views/Home.vue`,
and two new things: `frontend/src/components/home/` and
`frontend/tests/home.test.js`.

**3. Look at it.** This runs the app with sample data, so you don't need the
backend or a sign-in:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

Open <http://localhost:5174> and compare it with the pictures above.

**4. Run the checks:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**5. Commit and open the pull request.** There's a
[description to paste](#pull-request-description) below.

**To undo it**, revert the commit. Nothing else depends on it.

## What to look at in review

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

## The files

All in `frontend/src/components/home/`, except the first and last.

| File | What it does |
| --- | --- |
| `views/Home.vue` | The page: puts the sections in order. **Replaces today's file.** |
| `home-content.js` | The words and links in the lists. |
| `home.css` | What the sections share: the colors with no app token, the grid, the fades and the card. Every name starts with `home-`. |
| `HomeHero.vue` | The headline, buttons and animation. |
| `HeroCompass.vue`, `hero-compass.js`, `hero-compass.css` | The animation: component, drawing and timing, colors. |
| `HomeRoles.vue` | The role picker. |
| `HomeButtonDemo.vue` | The live button. |
| `HomeToolPreview.vue` | The small samples on the tool cards. |
| `HomeGoFurther.vue` | The last section, with the large compass. |
| `tests/home.test.js` | Tests for all of it. |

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

## If something looks wrong

| You see | Why |
| --- | --- |
| A sign-in page | The app started without `VITE_USE_MOCKS=true`. Stop it and run step 3 again. |
| An error about `UiPill` | The style guide patch isn't in yet. Start with [`STYLE_GUIDE.md`](STYLE_GUIDE.md). |
| The old homepage | The copy went to another folder. Run step 2 from the root of `cautious-lamp`. |
| The compass, but no animation | Your computer is set to reduce motion. That's the intended result. |
| `home.test.js` fails on a link or a size | A route or `UiButton` changed since this was written. The message names it; fix it in `home-content.js`. |

## Pull request description

```markdown
Replace the homepage with the new design.

- Hero with a compass that builds itself; plays once, respects reduced motion
- "Made for how you work" is now a role picker
- "What you see is what you build" is one card around the real UiButton
- Tool cards show a sample of what each tool makes
- "Go further" closes the page with the hero's compass and grid

Only `views/Home.vue` is replaced. Everything else is new, in
`components/home/`. No new dependencies. Needs the style guide change to go in first.

Design and notes: https://github.com/adamstavely/design-site-elevation/blob/main/docs/HOMEPAGE.md
```

## The design files

- [`artboards/html/Home.html`](../artboards/html/Home.html): the approved design, live. Open it in a browser.
- [`artboards/png/Home.png`](../artboards/png/Home.png) and [`Home-dark.png`](../artboards/png/Home-dark.png): the same, as pictures.
- [`animation/hero-compass.html`](../animation/hero-compass.html): the animation on its own. After changing it in this repo, run `npm run animation` to rebuild this file.

The app's version differs from the design below the hero, because it uses the
style guide's buttons, type, corners and spacing. **The app's version is the one to match.**
