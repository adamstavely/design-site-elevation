# Human-centered design section

New layouts for seven HCD guideline pages, the Laws of UX page and all 30 laws,
as finished code, with the chosen design board for each layout.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with these applied in
this order:

1. [The style guide](../docs/STYLE_GUIDE.md)
2. [The Getting started section](../getting-started/README.md), for the hero and
   shared parts the Laws of UX pages use
3. [The Guidelines section](../guidelines/README.md)
4. [The AI section](../ai/README.md). These pages use its blocks, and add to them

**If you copy one of those folders again later, do these steps again.** It would
put back older shared files.

## The pages

**On the documentation site (VitePress)**, in Markdown:

| Page | Address | Board | File in `frontend/docs/hcd/` |
| --- | --- | --- | --- |
| HCD principles | `/guidelines/hcd/principles` | [Board](artboards/principles.png) | `principles.md` |
| HCD process | `/guidelines/hcd/process` | [Board](artboards/process.png) | `process.md` |
| User research | `/guidelines/hcd/research` | [Board](artboards/research.png) | `research.md` |
| Research methods | `/guidelines/hcd/research-methods` | [Board](artboards/research-methods.png) | `research-methods.md` |
| Recruiting users | `/guidelines/hcd/recruiting-users` | [Board](artboards/recruiting-users.png) | `recruiting-users.md` |
| Conducting interviews | `/guidelines/hcd/conducting-interviews` | [Board](artboards/conducting-interviews.png) | `conducting-interviews.md` |
| Research reports | `/guidelines/hcd/research-reports` | [Board](artboards/research-reports.png) | `research-reports.md` |

**In the app**, in Vue:

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Laws of UX | `/hcd/laws-of-ux` | [Board](artboards/laws-of-ux.png) | `LawsOfUX.vue` |
| Each of the 30 laws | `/hcd/laws-of-ux/hick-law`, and so on | [Board, using Hick's Law](artboards/laws-of-ux-hicks-law.png) | `LawDetail.vue` |

**Not here:** The HCD council page and HCD's own Accessibility page are being removed: see
[Pages to remove](../removals/README.md). The section's overview page is in
[the overview pages](../overview-pages/README.md).

**Where a board and the code differ, follow the code.** It uses the site's own
components and the [page frame](../guidelines/README.md#the-page-frame) from the
Guidelines section.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/hcd/frontend .
```

This replaces the two Laws of UX pages and their data, `PageSources.vue`, the
blocks' plugin and styles, one example picture, the docs README and one test.
Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/hcd/wiring.patch
```

This adds the icons and the side menu group, and lists the new components. It
also makes one small fix in `main.js`: links to a part of a page now stop just
below the top bar, not under it. That applies to every page in the app.

**3. Update one line in a test.** It reads a law's old text:

```bash
perl -pi -e "s/\['hick-law'\]\.content\.overview/['hick-law'].description/" frontend/tests/researchLanding.test.js
```

**4. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**5. Look at them.** The guideline pages are at
`http://localhost:5175/guidelines/hcd/process`:

```bash
npm run docs:dev --prefix frontend
```

The laws are in the app, at `/hcd/laws-of-ux`.

There are no new packages. There is also [one icon to change](SUS_ICON.md) in the
HCD side menu, which you can do at any time.

## The laws

All 30 laws use one layout. The words and pictures are data, so changing a law
means editing one entry, not a page:

| File in `frontend/src/` | What it holds |
| --- | --- |
| `data/laws/see.js`, `decide.js`, `remember.js`, `act.js`, `expect.js` | The laws, one file for each group |
| `data/laws/draw.js` | The shapes and screen parts the pictures are made of |
| `data/lawsOfUX.js` | The groups, and the research each law cites |
| `components/laws/` | The components that draw them |

The text is our own. [Laws of UX](https://lawsofux.com/) by Jon Yablonski names and
collects the laws, and every page links to it. Its license (CC BY-NC-ND 4.0)
doesn't allow changed copies, so **don't paste its text in**.

Two new shared components can be used on any app page: `PageAside`, for "On this
page" and Related beside the text, and `GuideSection`, for the sections it links to.

## What's new for writers

The new blocks are listed with the others in
[`frontend/docs/README.md`](frontend/docs/README.md):

- `story`, `pairs` and `phrases`
- `swaps words Ask`, to name the second column
- `cards … plain`, `compare lists`, and lanes with the main row marked by stars

## Before you publish

- **Check the rules that change.** The research pages cover clearance, consent and
  thank-you payments, and HCD principles lists federal policies. The sources were read on December 30, 2026.
- **Clearance isn't on Recruiting users.** That was a design choice. It's still on
  User research, HCD process and Research methods.
- **Read the examples.** The studies, services and numbers in the pictures are made up.
- **Decide how people get to the guideline pages.** The app's own HCD menu still
  opens its old pages, and nothing publishes the documentation site yet.

## Accessibility

- An automated scan (axe, WCAG 2.2 AA) finds no problems on any of these pages, in
  light and dark, at desktop and phone widths and at 320px. It didn't cover the
  site's own top bar and menus.
- The example screens are pictures. Each has a text description, and nothing in
  them can be pressed or reached with the keyboard.
- "On this page" moves the keyboard to the section, and says which one is being read.
- The law filters say when they're on, and the number of laws found is announced.
- It hasn't been tested with a screen reader yet.

## Verified

With the style guide, Getting started, Guidelines and AI sections in place, the
frontend tests, the style, icon and component checks, and the app and docs builds
all pass.

The steps above were also tried on a clean copy of `main` (`758416f`), both before
and after [the overview pages](../overview-pages/README.md), and nothing new
failed. Four unrelated tests fail in that copy with or without this section, in
`phoneShell`, `sessionReplay` and `workspaceDetailLateResponses`.
