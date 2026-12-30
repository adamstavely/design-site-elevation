# Getting started

All 19 pages of the Getting started section, in Vue.

**Do [Shared parts](../common/README.md) first.** The [main guide](../README.md) has the full order.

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

**Where a board and the code differ, follow the code.** The boards shorten some text and draw simplified controls.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the 19 pages and adds the parts they use.

```bash
cp -R ../design-site-elevation/getting-started/frontend .
```

**2. Connect them.** This adds the new files to the style check.

```bash
git apply --3way ../design-site-elevation/getting-started/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** Then open `/getting-started`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

## Also in this folder

**[Move Accessibility](MOVE_ACCESSIBILITY.md)** from Guidelines to Getting started → Foundations. Do it after the Guidelines section.

## Change something later

| To change | Edit, in `frontend/src/` |
| --- | --- |
| Email addresses and channels | `data/contacts.js` |
| Sources | `data/sources.js`. Update `checked` when you edit a page that uses one |
| The list of foundations | `data/foundations.js` |
| Example screens and device frames | `components/getting-started/` |

## Before you publish

- **Set the real email domain.** Support and Get in touch use
  `designsystem.example.com`. Change `DOMAIN` in `src/data/contacts.js`.
- **Read the new example text**, such as the request form on Building trust and
  the password notice on Writing and content.
- **"Up to 50%" less development time is gone** from Purpose and benefits. It
  had no source. Add it back only with one.
