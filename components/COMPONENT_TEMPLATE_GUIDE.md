# Component page template guide

Every component page has the same sections, in the same order. You write one data file, and the template draws the page.

- **The template:** `frontend/src/views/ComponentDetail.vue`. Don't copy it, and don't change it for one component.
- **The example to copy:** `frontend/src/data/components/textInput.js`, at `/components/text-input`.

## What goes in each section

| Section | Field in the data file | What you fill in | When |
| --- | --- | --- | --- |
| Hero | `title`, `lead`, `minutes`, `spot` | Name, one sentence, minutes to read, a picture from `src/assets/illustrations/spot/` | Every page |
| Key points | `key` | Three short lines | Every page |
| Try it | `tryIt` | The component, its settings, and the code they make | If it fits |
| Anatomy of a … | `anatomy` | A picture with numbered parts, the code, and a note for each number | Every page |
| Kinds | `kinds` | A picture, a name and when to use it | If it fits |
| States, one by one | `states` | What people see, what they hear, and the code | Every page |
| Easy to get wrong | `do`, `dont` | One of each: a picture and a sentence | Every page |
| Settings | `settings` | Name, type and what it's for | Every page |
| Is this the one you need? | `choices` | What someone needs, and the component for it | Every page |
| Make it work for everyone | `everyone` | Three to five things to do | Every page |
| Before you ship | `ship` | Six things to check | Every page |
| Sources | `[key]` in your words, or `cite` | A key from `SOURCES` in `src/data/componentPages.js` | If you cite something |
| Related | `related` | Two or three pages. Component status is added for you | Every page |

**These fill themselves in** from the component's `id`:

| What | Where it comes from |
| --- | --- |
| Status | The component library, the same as Component status |
| Version and "What's changed" | The changelog's latest three versions |
| "Get the files" | The Figma and GitHub links, when the server has `COMPONENT_FIGMA_URL_TEMPLATE` and `COMPONENT_SOURCE_URL_TEMPLATE` set |
| "On this page" | The sections the page has |

Anything with nothing to show is left out. Never type in a version, a status or a link to stand in for a real one.

## Add a page

1. Copy `src/data/components/textInput.js`, and change the words, pictures and settings. `id` is the component's id in the library.
2. Draw the anatomy. Copy `src/components/component-page/TextInputAnatomy.vue`, and put a `PartPin` beside each part.
3. Add the file to `componentPages` in `src/data/componentPages.js`. Its place in the list sets Previous and Next.
4. Add its address in five places:
   - `src/main.js`: a route to `ComponentDetail.vue`
   - `src/components/DocumentationDrawer.vue`: `componentItems`, for the menu
   - `src/router/searchIndex.js`: for search
   - `src/views/Components.vue`: `pages`, for the overview
   - `src/composables/useComponentPatternStatus.js`: `COMPONENT_PAGES`, so its name on Component status is a link
5. If its name has more than one word, add it to `src/components/Breadcrumbs.vue`.
6. Add the anatomy file to `scripts/reskinned.json`, so the style check covers it.

(All paths are in `frontend/`.)

## Writing it

- **Pictures use the real component.** A picture is `{ component, props }`, so it can't go out of date. Add `words` for text inside it, and `focused: true` to show it in use.
- **Use short, plain words.** Say what people see and do.
- **Put code in backticks**, and sources in square brackets: `` 'Set `autocomplete` [autofill]' ``. They number themselves.
- **A component with no page yet** goes in `choices` with a `label` and no `to`. It shows as plain text, not a broken link.
- **What people hear** is what a screen reader says. Listen to it; don't guess.
- **Open each source** before you cite it, and set `checked` to today.

## Check it

From `frontend/`:

```bash
npm run check:styles
npm run check:sfc
npm run check:icons
npm test
```

`tests/componentPages.test.js` checks every page in the list: its sections and their order, its numbers, and its links.

Then look at the page in light and dark and on a small screen, and use it with only the keyboard.
