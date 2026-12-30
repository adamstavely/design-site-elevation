# Getting started section

New layouts for all 19 pages of the Getting started section, as finished Vue
code, with the chosen design board for each one.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with
[the style guide](../docs/STYLE_GUIDE.md) applied. The pages use its colors,
type sizes and dark code blocks.

## The pages

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Getting started | `/getting-started` | [Board](artboards/getting-started.png) | `GettingStarted.vue` |
| Why a design system? | `/getting-started/why-design-system` | [Board](artboards/why-a-design-system.png) | `WhyDesignSystem.vue` |
| Purpose and benefits | `/getting-started/purpose-and-benefits` | [Board](artboards/purpose-and-benefits.png) | `PurposeAndBenefits.vue` |
| Improving UX through acquisition | `/getting-started/improving-ux-through-acquisition` | [Board](artboards/improving-ux-through-acquisition.png) | `ImprovingUXThroughAcquisition.vue` |
| Quick start | `/getting-started/quick-start` | [Board](artboards/quick-start.png) | `QuickStart.vue` |
| Installation | `/getting-started/installation` | [Board](artboards/installation.png) | `Installation.vue` |
| Best practices | `/getting-started/best-practices` | [Board](artboards/best-practices.png) | `BestPractices.vue` |
| Resources | `/getting-started/resources` | [Board](artboards/resources.png) | `Resources.vue` |
| Design principles | `/getting-started/principles` | [Board](artboards/design-principles.png) | `DesignPrinciples.vue` |
| Design themes | `/getting-started/themes` | [Board](artboards/design-themes.png) | `DesignThemes.vue` |
| Adopt | `/getting-started/adopt` | [Board](artboards/adopt.png) | `Adopt.vue` |
| Contribute | `/getting-started/contribute` | [Board](artboards/contribute.png) | `Contribute.vue` |
| Support and help | `/getting-started/support` | [Board](artboards/support-and-help.png) | `Support.vue` |
| Get in touch | `/getting-started/get-in-touch` | [Board](artboards/get-in-touch.png) | `GetInTouch.vue` |
| Atomic design | `/getting-started/foundations/atomic-design` | [Board](artboards/atomic-design.png) | `AtomicDesign.vue` |
| Building trust | `/getting-started/foundations/building-trust` | [Board](artboards/building-trust.png) | `BuildingTrust.vue` |
| Responsiveness | `/getting-started/foundations/responsiveness` | [Board](artboards/responsiveness.png) | `Responsiveness.vue` |
| Usability | `/getting-started/foundations/usability` | [Board](artboards/usability.png) | `Usability.vue` |
| Writing and content | `/getting-started/foundations/writing-content` | [Board](artboards/writing-and-content.png) | `WritingContent.vue` |

**Where a board and the code differ, follow the code.** The boards shorten some
text and draw simplified controls. The code keeps the full text and uses the
app's own components.

**Accessibility is moving here** from Guidelines, as a sixth foundation. See
[Move Accessibility](MOVE_ACCESSIBILITY.md).

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files.** This replaces the 19 pages and one test, and adds the rest:

```bash
cp -R ../design-site-elevation/getting-started/frontend .
```

**2. Connect them.** This makes small edits to four shared files:

```bash
git apply --3way ../design-site-elevation/getting-started/wiring.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Look at it**, then open `/getting-started`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

There are no new packages, routes or menu changes.

## What's in the code

| Folder | What it is |
| --- | --- |
| `src/views/` | The 19 pages. They only arrange components: no inline styles and no `<style>` blocks. |
| `src/components/ui/` | 17 new shared components, for any page. The patch adds them to the table in `RESKIN_GUIDE.md`. |
| `src/components/getting-started/` | 25 components for this section: annotated screens, device frames, the contribution form. |
| `src/styles/hero-panel.css` | The hero's text and grid colors. Its background and border are the same tokens as other blue cards. |
| `src/data/` | Contacts, sources and the list of foundations, each kept in one place. |

### The hero

`PageHeroPanel` is the blue panel with the blueprint grid. Its sizes, grid and
colors are copied from the guidance site's
[`DocHero.vue`](../app/frontend/docs/.vitepress/theme/design-blocks/DocHero.vue),
so change both together. Its buttons are the app's standard ones.

### Sources

Anything taken from published work has a numbered citation (`UiCite`) and a
Sources section (`PageSources`), like the Markdown pages. Nine pages have one.
The sources are in `src/data/sources.js`. Update `checked` when you edit a page
that uses one.

### Contribute

The form does the same job as before, with the same permission. It's now
`ContributionForm.vue`.

## Before you publish

- **Set the real email domain.** Support and Get in touch use
  `designsystem.example.com`. Change `DOMAIN` in `src/data/contacts.js`.
- **Read the new example text**, such as the request form on Building trust and
  the password notice on Writing and content.
- **"Up to 50%" less development time is gone** from Purpose and benefits. It
  had no source. Add it back only with one.

## Accessibility

- The example screens are pictures: a screen reader hears one description, and
  the keyboard skips them.
- An automated scan (axe, WCAG 2.2 AA) finds no problems on any page, in light
  and dark at desktop width, in dark on a phone, and at 320px wide.
- Every control can be reached by keyboard and shows a focus ring.
- It hasn't been tested with a screen reader yet.

## Verified

Applied with the steps above to a clean copy of `main` (`758416f`) with the
style guide: all 648 tests, the style, icon and component checks, and the build pass.
