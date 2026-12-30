# Human-centered design

The HCD overview, the Laws of UX and all 30 laws in the app, and eight Markdown pages on the guidance site.

**Do [Artificial intelligence](../ai/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

**On the guidance site**, in Markdown:

| Page | Address | Board | File in `frontend/docs/hcd/` |
| --- | --- | --- | --- |
| HCD principles | `/guidelines/hcd/principles` | [Board](artboards/principles.png) | `principles.md` |
| HCD process | `/guidelines/hcd/process` | [Board](artboards/process.png) | `process.md` |
| User research | `/guidelines/hcd/research` | [Board](artboards/research.png) | `research.md` |
| Research methods | `/guidelines/hcd/research-methods` | [Board](artboards/research-methods.png) | `research-methods.md` |
| Recruiting users | `/guidelines/hcd/recruiting-users` | [Board](artboards/recruiting-users.png) | `recruiting-users.md` |
| Conducting interviews | `/guidelines/hcd/conducting-interviews` | [Board](artboards/conducting-interviews.png) | `conducting-interviews.md` |
| Research reports | `/guidelines/hcd/research-reports` | [Board](artboards/research-reports.png) | `research-reports.md` |
| Measuring success | `/guidelines/hcd/measuring-success` | [Board](artboards/measuring-success.png) | `measuring-success.md` |

**In the app**, in Vue:

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| HCD overview | `/hcd` | [Board](artboards/overview.png) | `HcdHub.vue` |
| Laws of UX | `/hcd/laws-of-ux` | [Board](artboards/laws-of-ux.png) | `LawsOfUX.vue` |
| Each of the 30 laws | `/hcd/laws-of-ux/hick-law`, and so on | [Board, using Hick's Law](artboards/laws-of-ux-hicks-law.png) | `LawDetail.vue` |

**Where a board and the code differ, follow the code.**

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the overview and the two Laws of UX pages, and adds the rest.

```bash
cp -R ../design-site-elevation/hcd/frontend .
```

**2. Connect them.** This adds the HCD group to the side menu, puts Measuring success in the app's menu and search, and updates one test.

```bash
git apply --3way ../design-site-elevation/hcd/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** It's at `http://localhost:5175/guidelines/hcd/process`:

```bash
npm run docs:dev --prefix frontend
```

The laws are in the app, at `/hcd/laws-of-ux`.

## Also in this folder

**[Change one icon](SUS_ICON.md)** in the HCD side menu. Two tools share the same one today.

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

## Before you publish

- **Check the rules that change.** The research pages cover clearance, consent and
  thank-you payments, and HCD principles lists federal policies. The sources were read on December 30, 2026.
- **Clearance isn't on Recruiting users.** That was a design choice. It's still on
  User research, HCD process and Research methods.
- **Read the examples.** The studies, services and numbers in the pictures are made up.
- **Decide how people get to the guideline pages.** The app's own HCD menu still
  opens its old pages, and nothing publishes the documentation site yet.

## Accessibility

- The example screens are pictures. Each has a text description, and nothing in them can be pressed or reached with the keyboard.
- The law filters say when they're on, and the number of laws found is announced.
- [Tested with an automated scan](../README.md#accessibility), but not with a screen reader yet.
