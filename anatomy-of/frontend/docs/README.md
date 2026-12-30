# Design System Guidelines Documentation

This directory contains the VitePress documentation for the Design System Guidelines.

## Development

To run the documentation in development mode:

```bash
npm run docs:dev
```

This will start the VitePress dev server on `http://localhost:5175/guidelines/`

## Building

To build the documentation for production:

```bash
npm run docs:build
```

The built files will be output to `docs/.vitepress/dist/`

## Preview

To preview the built documentation:

```bash
npm run docs:preview
```

## Structure

- `index.md` - Guidelines overview
- `colors.md` - Color guidelines
- `typography.md`, `spacing.md`, `shadows.md`, `accessibility.md` - The other foundations
- `voice-and-tone.md`, `tui-guidance.md` - Content and terminal guidelines
- `components/` - Component documentation
- `patterns/` - Design patterns
- `.vitepress/config.js` - VitePress configuration
- `.vitepress/design-blocks/` - The Markdown blocks (`::: hero`, `::: do`…)
- `.vitepress/theme/design-blocks/` - How the blocks look and behave, and the pictures (`demos/`)

## Adding Content

Add or edit markdown files in this directory, then add each new page to `sidebar` (and `nav` if it belongs there) in `.vitepress/config.js`: VitePress doesn't list pages on its own. Routing and local search pick new pages up automatically.

## Guideline page blocks

Pages are Markdown. No page needs HTML, a class or a style. Start each one with `::: hero`, and end it with `::: related aside`. Blocks for whole pages, guidance, tokens and code (`::: do`, `::: checklist`, ```` ```tokens ````…) are listed at the top of `design-blocks/plugin.js`. These are the ones for guideline pages, from `design-blocks/guide-blocks.js`:

| Block | What it makes |
| --- | --- |
| `::: related aside` | Related pages in the side nav, under "On this page". Screens under 1280px have no side nav, so they get cards at the end. Without `aside`: a row of cards |
| `::: annotated` | A picture or a `terminal`, then `1. Title: text` for each numbered pin. `1. Title {token}: text` adds the token's light and dark values. `- 8px: text` shows a bar that wide. `::: annotated side` puts the list beside the picture |
| `::: tabs` | `### Title {icon}` sections as tabs. A numbered list becomes numbered rows. A picture first goes beside the text, and a line of bold text after it is the heading |
| `::: tone-picker` | `### Moment {icon}` sections: a line of text, `> example`, `- Tone: 0 to 100`, `- Where it appears: a, b` |
| `::: cards 3` | `### Title {icon}` sections as cards, in 2, 3 or 4 columns. `::: cards art` gives the icon a picture area. `::: cards tiles` puts it on a tile. A section can start with a picture, `<ACard />`. `### Title \| Label` adds a label above the title (`\| *Label*` in blue), and `\| pass` or `\| fail` a result beside it |
| `::: cards 2 heads` | The icon beside the title, `### Title {icon} \| success: Text` for a badge at the end (`accent`, `success`, `warning`, `danger`), and lines between list items. `::: cards 2 heads plain` has dots before list items instead, and shows `*a last line*` as quiet text. A picture first in a section goes under its title |
| `::: cards 2 beside` | The icon, or the card's number, to the left of its title and text. Good with a picture first |
| `::: cards 2 heads checks` | A check before each list item. `- {x} text` gets a cross |
| `::: cards 2 fit wide` | `fit`: pictures as tall as what’s in them. `wide`: an odd last card fills the row |
| `::: points` | Short points in a box: `- a point` |
| `::: beside` | A picture first, then `**Use it when**`, `- when to use it` and `- {x} when not to` beside it |
| `::: cards 3 badges` | The title as a colored badge: `### Remember {check} \| success`, a list, then a line of text |
| `::: fold` | `### Title` sections that open and close |
| `::: stat 1 in 4 \| caption` | One large figure beside its text |
| `::: numbers` | `- 4.5:1 \| Title \| text` |
| `::: statuses` | `- success \| Example \| Use it for`: also `warning`, `danger`, `info` |
| `::: key-cards` | `Ctrl+C \| Interrupt \| text`. Spaces separate alternative keys |
| `::: page-list` | `- [Title](/page)` as an index in columns |
| ```` ```terminal Title ```` | Terminal output. `{ok\|…}`, `{err\|…}`, `{warn\|…}`, `{dim\|…}` and `{path\|…}` color it, `{sel\|…}` is the selected row, `{#1}` is a pin |
| ```` ```typeface ````, ```` ```type-scale ````, ```` ```type-weights ```` | Type at its real size |
| ```` ```shadow-levels ````, ```` ```layers ```` | Shadows in both themes, and what sits in front of what |
| ```` ```space-scale ````, ```` ```corners ```` | Spacing steps and corner sizes |
| `::: rows Name` | `1. Title \| text \| Yes: go to 2 \| No: it’s safe`. The answers are optional |
| `::: rows Name` with bullets | `- {icon} Title \| text \| when to use it` |
| `::: everyone` | The accessibility section. `- {icon} What to do \| text`, three to five times |
| `::: facts` | `- Name \| What it means` |
| `::: beliefs` | `- What people think \| What’s true \| How to close the gap` |
| `::: flow Name` | `1. {icon} Title \| text` as steps from left to right. With bullets, parts that talk to each other. With no icons, `1. Title \| text` as numbered steps on the grid, and `*Title*` marks one |
| `::: depths` | `### Title \| When \| Who` sections from a little to a lot: a picture, then a line of text |
| `::: message` | `- danger \| Words \| What this part is \| why`: one message in colored parts. Also `success`, `info` |
| ```` ```lanes Name ```` | `\| Step \| Step`, then `Person {user} \| what they do \| …` for each row. `*Research* {search}` is the row to look at: with one, the other rows are quieter and the columns have no numbers |
| `::: swaps words` | `- Old wording \| Better wording`, under "Instead of" and "Write". `::: swaps words Ask` renames "Write". `- Old wording \| Why \| Better wording` adds a "Why" column |
| `::: story Name` | `### Title` sections from start to end: a picture of the thing at that point, then a line of text. `### 10s \| Title` shows a time in place of the number. `::: story when Name` is for times that are words, like `### They leave \| Title` |
| `::: pairs First \| Then` | `- This \| That`: what leads to what, with a name over each side |
| `::: phrases Name` | `- “Tell me more.”`: short things to say, side by side |
| `::: swaps` | `- {icon} Old way \| Better way`. `::: swaps cards` shows them as cards |
| `::: key-steps Name` | `1. Tab \| What to do \| What happens` |
| `::: groups Name \| fail Why` | `- Group: Item, Item`. Use `pass` or `fail`, with a reason |
| `::: compare` | `### Title \| pass` sections side by side: a picture, then `- {icon} text`. `::: compare lists` is for two plain lists |
| `::: try [Label](/page) {icon}` | A picture of a tool, with a button that opens it |
| ```` ```icon-set ```` | `Group \| icon-name Label, icon-name Label` |
| ```` ```contrast-pairs Name ```` | `On \| White surface-raised \| Navy app-action`, then `Link \| app-link` for each row. Ratios are measured in the browser, in the light theme |
| ```` ```tool contrast-checker ```` | `text: accent-text, app-link` and `background: accent-subtle, app-action` as menus. With one color each, people type their own |
| `::: faq plain Name` | `### Question? {Topic}` sections with no title bar or feedback buttons, and the first one open |
| `:badge[success: Easy]` | A badge in a color: `accent`, `success`, `warning` or `danger` |
| `:key[Ctrl K]`, `:check[Yes]`, `:cross[No]` | In a sentence or a table: keys, and a result with its icon |

**Make it work for everyone.** Every page of guidance has this section. Write `## Make it work for everyone`, then `::: everyone`, just before the checklist (or before Sources if there isn't one). Don't give it another name. Say what's special about this page, not rules that belong on every page. More detail, like code or a table of what gets read out, goes under the block. The app's own pages use `EveryoneSection` from `src/components/ui`. Pages that are all about accessibility don't need it: Accessibility, Color contrast, Focus, Flashing, and Keyboard and gestures. A test checks the rest.

**Anatomy of.** If a page is about something you can draw and point at, like a form, a finding or a focus ring, give it a section that names the parts. Write `## Anatomy of a …`, then `::: annotated` with a picture and a numbered line for each part. Put it near the top, unless people have to choose a kind first. The app's Markdown guides use the same block, and its Vue pages use `AnnotatedScreen`. Pages about a choice or a process don't need one.

In `::: related`, an item is a path (`- /colors`: title, text and picture come from that page) or `[Title](/path) {spot/name}: text`.

**The page frame.** Breadcrumbs, "On this page", Related, "Keep going" and "Was this page helpful?" come with the hero: any page with `::: hero` gets them. Sizes are in `theme/design-blocks/page-frame.css` and follow the `ExContrast`, `ExEmpty` and `ExTabs` layouts in the design-site-elevation repo. Yes and No send an `md-feedback` event for analytics to pick up; nothing stores the answers yet.

**Links to the app.** Write `app:/tokens` for a page of the app outside this site. It uses this site's address when built and `http://localhost:5174` in development. Set `DOCS_APP_URL` if the app is somewhere else.

**Pictures.** A `.vue` file in `.vitepress/theme/design-blocks/demos/` can be used in a page by its name: `<SpaceCard />`. Wrap it in `DocDemo` with a `label` that says what it shows. It's read as one image, and the keyboard skips it. Add `plain` to leave out the grid panel behind it. Number its parts with `<DocPin n="1" />`. Use tokens only.

**AI examples.** `<ExampleCard title="Send this?" text="You can’t unsend it." :actions="['Send', 'No']" />` draws a small message, question or field, and describes itself to screen readers from its own words. The props are listed in `demos/ExampleCard.vue`. Bigger screens are built from `AppPicture`, `PictureFrame`, `ChatField`, `ChatBubble`, `ScreenCard`, `IconLine` and `AiLabel`.

**Interface examples.** `<MessageExample kind="toast" title="Permit saved" action="Undo" />` draws a toast, a dialog (`kind="dialog"`) or an alert (`info`, `success`, `warning`, `danger`), and describes itself. Pictures with pins are built from the same parts: `AlertBox`, `ToastBox`, `DialogBox` and `FieldBox`.

**Sources.** Cite with `[^id]`, and define `[^id]: Publisher, Title. URL {accessed YYYY-MM-DD}` at the end of the file. Put `## Sources` where the list should go.

## Integration

This site is standalone: the main app doesn't embed it, and `MarkdownViewer` doesn't render the blocks. The app's Guidelines pages render their own copies of these topics from `public/docs` with `MarkdownViewer`. The illustrations under `/svgs/` are shared: the site resolves them from the app's `public/svgs` (see the alias in `.vitepress/config.js`).

CI runs `npm run docs:build`, which fails on dead links and missing images.
