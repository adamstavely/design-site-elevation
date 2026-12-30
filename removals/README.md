# Pages to remove

Twelve app pages and four documentation pages to take out of the design system site, and how to do it without leaving broken links.

**Do this after the style guide (job 1) and the new homepage (job 2).** The style guide patch edits several of these
pages, so it won't apply once they're deleted.

## The list

| Section | Page | Address | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Components | Testing framework | `/components/testing` | `ComponentTesting.vue` |
| Components | Documentation generator | `/components/documentation` | `DocumentationGenerator.vue` |
| Components | Component scaffolding wizard | `/components/scaffold` | `ComponentScaffoldingWizard.vue` |
| Components | Component composition | `/components/composition` | `ComponentComposition.vue` |
| Components | Button | `/components/buttons` | `ComponentButton.vue` |
| Components | Badge generator | `/components/badge-generator` | `BadgeGenerator.vue` |
| Components | Progress generator | `/components/progress-generator` | `ProgressGenerator.vue` |
| Components | Loading spinner generator | `/components/loading-generator` | `LoadingSpinnerGenerator.vue` |
| HCD | HCD council | `/hcd/council` | `HcdCouncil.vue` |
| HCD | Accessibility (HCD's own) | `/hcd/accessibility` | `HcdAccessibility.vue` |
| HCD | User persona generator | `/research/user-personas` | `UserPersonaGenerator.vue` |
| Tokens | Design extractor | `/tokens/extract` | `DesignExtractor.vue` |

### And four documentation pages

These are on the guidelines site. They were left out of the redesign.

| Page | Address | Files, in `frontend/docs/` and `frontend/public/docs/` |
| --- | --- | --- |
| Buttons | `/guidelines/components/buttons` | `components/buttons.md` |
| Forms | `/guidelines/components/forms` | `components/forms.md` |
| Cards | `/guidelines/components/cards` | `components/cards.md` |
| Typography (the second, empty one) | `/guidelines/guidelines/typography` | `guidelines/typography.md` |

**Keep the main Typography page**, `/guidelines/typography`. Its file is `typography.md`, one folder up.

Their steps are in [part 6](#6-the-four-documentation-pages).

## What the menus look like

![The Components, HCD and Tokens side menus, before and after](menus-before-after.png)

The picture doesn't show HCD's Accessibility page, because it was never in a side menu.

## Keep these

- **`frontend/public/docs/hcd/accessibility.md`.** The main Accessibility page shows this file. Only HCD's own page and
  address go.
- **All the illustrations.** Toolcraft tools and other pages use most of them.
- **The `UiButton` component**, and `UiDesignedButton`, which Token studio uses.
- **Saved user personas, compositions and style dictionaries** (`user-personas`, `compositions` and `style-dictionaries`
  in the workspace code). That's people's data, and it stays in their workspaces.
- **The "Component Composition" pattern** and the "Composition" pattern category. They're guidance, not this page.
- **Chromium and `playwright`** on the server. Accessibility scans use them.
- **The `ds scaffold` command** in `cli/`. It has its own templates and doesn't use the wizard.

## Steps

### 1. Pages

1. Delete the twelve files in the first table.
2. In `frontend/src/main.js`, delete their twelve routes. No redirects: the old addresses show the "not found" page.
3. Delete the files only these pages used:
   - `frontend/src/components/ComponentPreview.vue`
   - `frontend/src/data/componentButtonExamples.js`
   - `frontend/src/utils/componentDocs.js` and `frontend/tests/componentDocs.test.js`
   - `frontend/tests/componentComposition.test.js`
   - `frontend/public/docs/hcd/council.md`
4. Remove the deleted `.vue` files from `frontend/scripts/reskinned.json`.

### 2. Menus, cards and search

All paths are in `frontend/src/`. If you've added [the overview pages](../overview-pages/README.md), skip the changes to
`views/Components.vue`, `views/HcdHub.vue` and `views/Tokens.vue`: they're already made.

| File | Change |
| --- | --- |
| `components/DocumentationDrawer.vue` | Remove the eleven menu links. HCD's Accessibility page has none. |
| `router/searchIndex.js` | Remove the twelve search entries. |
| `components/Breadcrumbs.vue` | Remove the `/components/buttons` and `/hcd/accessibility` lines. |
| `views/Components.vue` | Remove the "Generators" section and its `generators` list, and the Button, scaffolding, composition, testing and documentation cards. End the intro "…with the tools to build and ship them." Change the "Build and ship" description to "Get components ready for release." |
| `views/HcdHub.vue` | Remove the HCD council, Accessibility and User persona generator cards. |
| `views/ForResearchers.vue`, `views/ResearchRepo.vue` | Remove the User persona generator card. |
| `views/ForResearchers.vue` | Also remove the Accessibility card. |
| `views/ForDevelopers.vue` | Remove the scaffolding, testing, documentation and Design extractor cards. Change the Components description to "Find a component and inspect it on any page." |
| `views/Tokens.vue` | Remove the Design extractor card. |
| `views/StyleLibrary.vue` | Remove the Design extractor button, and its mentions in the intro and the empty message. |
| `components/home/home-content.js` | Remove the "Component testing" link. |
| `data/patternSnippets.js` | Remove the Buttons link. |
| `composables/useComponentPatternStatus.js`, `views/HandoffTools.vue`, `views/PerformanceAnalysis.vue` | Remove the `button` entry from the list of component pages. |
| `router/featureFlagGuards.js`, `views/FeatureFlags.vue` | Remove testing, documentation, composition and user personas. In `FeatureFlags.vue`, also change the "Example" text, which uses testing. Use `/components/status` and `component-status` instead. |
| `services/api.js` | Remove `designExtractionAPI`. |
| `services/componentMetadataService.js` | Change the button's `docs` link to `/components`. Loupe uses it. |
| `views/ComponentColorPicker.vue` | Remove the `/components/buttons` line from `routeToIdMap`. |
| `components/admin/IntegrationsPanel.vue` | Remove "design extraction" from the Chromium line. |

In `frontend/public/docs/`:

- `hcd/principles.md`, `hcd/research-methods.md` and `ai/components.md`: change the link `/hcd/accessibility` to
  `/guidelines/accessibility`.
- `hcd/process.md`: remove the sentence about the HCD council.
- `hcd/research.md`: remove the User persona generator link.
- `data-viz/dashboard-design.md`: keep the word "persona", but remove its link.

### 3. Server

All paths are in `backend/src/`.

1. Delete the `design-extraction/` and `component-scaffolding/` folders, and remove both modules from `app.module.ts`.
   Nothing else in the repo calls them. **If anyone outside it uses `/api/v1/component-scaffolding`, tell them first.**
2. Run `npm uninstall dembrandt -w backend` from the top folder. Nothing imports it.
3. In `workspaces/workspaces.controller.ts`, remove `createStyleDictionary`. Only the Design extractor used it.
4. In `feature-flags/feature-flags.service.ts`, remove `component-testing`, `component-documentation`,
   `component-composition` and `user-persona-generator`.
5. In `integrations/integrations.service.ts`, remove "and design extraction" from the Chromium message.
6. In `design-system/design-system.service.ts`, make `docsLink` point to `/components` for every component. It sends Button to
   its own page today.

In `vscode-design-system-extension/src/docsUrl.ts`, remove the `button` and `buttons` lines, so Button opens `/components`.

### 4. Tests

| File | Change |
| --- | --- |
| `frontend/tests/guidanceDocPage.test.js` | Remove `'hcd/council'` from the list. Keep `'hcd/accessibility'`: it checks the file, which stays. |
| `frontend/tests/userInputHtml.test.js` | Remove the `UserPersonaGenerator` import and test. Keep the chat tests. |
| `frontend/tests/componentPatternStatus.test.js` | Expect **no** link to `/components/buttons`. |
| `frontend/tests/appLinks.test.js` | Change `/components/composition` to `/components/status`. |
| `frontend/tests/topNavPhone.test.js` | The same change, and search for `'component status'` instead of `'composition'`. |
| `backend/src/common/validation/global-validation.spec.ts` | Remove the scaffolding and extraction checks and imports, and the `createStyleDictionary` line. |
| `backend/src/design-system/component-metadata.spec.ts` | Expect Button's `docs` link to be `/components`, like the others. |
| `vscode-design-system-extension/test/docsUrl.test.ts` | The same: Button opens `/components`. |
| `backend/src/workspaces/workspaces.http.spec.ts` | Remove the "older Design Extractor path" test. |

### 5. Docs

Update the mentions in `COMPONENT_TEMPLATE_GUIDE.md` (it uses the Button page as its template, so point it at
`ComponentColorPicker.vue`), and in these files in `docs/`: `APP_INTERACTIVE_TOOLS_STRATEGY.md`, `AUTH.md`,
`CODE_QUALITY_IMPROVEMENTS.md`, `COMPONENT_REQUEST_WORKFLOW_ANALYSIS.md`, `COMPONENT_SCAFFOLDING_*.md`,
`FEATURE_IDEAS.md`, `GETTING_STARTED_COMPONENTS.md`, `INTEGRATIONS.md`, `PERFORMANCE_SECTION_SETUP.md` and
`WORKSPACES.md`. Also change the Button page link in the README files of `loupe-tool-standalone/` and
`vscode-design-system-extension/`, and in the extension's `package.json`.

### 6. The four documentation pages

**Do this after every other section is in.** It edits pages those folders replace.

**Save the advice first.** Buttons, Forms and Cards have rules that aren't all written down elsewhere, such as how to label a button and
which control to use. Move what you want to keep into the new component pages.
The second Typography page has nothing to save: it's a title and two general sentences.

1. Delete `components/buttons.md`, `components/forms.md`, `components/cards.md` and `guidelines/typography.md` in both
   `frontend/docs/` and `frontend/public/docs/`.
2. Change what links to them:

| File | Change |
| --- | --- |
| `frontend/docs/.vitepress/config.js` | Remove Buttons, Forms and Cards from the Components menu, and the Typography link to `/guidelines/typography` from the Guidelines menu. Keep the two links to `/typography`. |
| `components.md`, in both folders | Remove the "Available Components" section. |
| `frontend/docs/shadows.md` | Remove the Cards link from Related. |
| `frontend/docs/guidelines/iconography.md`, `frontend/docs/guidelines/keyboard-gestures.md` | Remove the Buttons link from Related. |
| `memory-personalization.md`, `designing-for-mcp-ui.md` and `safe-exploration.md`, in `frontend/docs/ai/` | Change the Forms link in Related to `[Form patterns](/patterns/forms)`. |
| `frontend/src/components/Breadcrumbs.vue` | Remove the `/components/forms` and `/components/cards` lines. |
| `frontend/src/services/componentMetadataService.js` | Change every `docs` link to `/components/forms` or `/components/cards` to `/components`. Loupe uses them. |
| `frontend/src/views/ComponentColorPicker.vue` | Remove the `/components/forms` and `/components/cards` lines from `routeToIdMap`. |
| `backend/src/ai-assistant/design-system-context.ts` | Remove the Buttons, Forms and Cards files from `GUIDELINE_DOCS`. The AI assistant reads them for its answers today. |

3. Check that `npm run docs:build --prefix frontend` passes.

## Good to know

- **Color picker becomes the only page under "Browse components"**, and Library export the only one under "Build and ship".
- **People's saved compositions stay in their workspaces**, but the visual builder is gone. They can only edit them there as JSON.
- **Old bookmarks and links to these pages stop working**, on purpose. Loupe, the VS Code extension and the server link to
  the Button page today, so the steps above point them at `/components`.
- **What to use instead of the generators:** Trenchcoat's `tc-progress-bar`, `tc-status-tracker`, `tc-gauge`,
  `tc-badge-pop` and `tc-skeleton`. It has no plain status badge or general spinner yet, so use the app's `UiPill` and
  `UiSpinner` for those.

## Check it

- [ ] `npm test`, `npm run check:styles`, `npm run check:icons`, `npm run check:sfc` and `npm run build` pass in `frontend/`
- [ ] `npm test` passes in `backend/`
- [ ] The three side menus match the picture above
- [ ] `npm test` passes in `vscode-design-system-extension/`
- [ ] Each old address shows the "not found" page
- [ ] The main Accessibility page still shows its text
- [ ] Searching for "badge generator" or "persona" doesn't offer a removed page

We tried steps 1 to 4 on a copy of `main` at `758416f` with jobs 1 and 2 applied. The frontend and backend tests, the checks
and the build passed, and all eleven old addresses show the "not found" page. For the VS Code extension, we ran only the
test for its links. HCD's Accessibility page was added to the list later, and we tried its steps on a copy with the HCD
section and the overview pages: the checks and build
passed, and no new frontend test failed. We didn't run the `npm uninstall` command; we only removed the line from `package.json`.
