# Toolcraft on the Tools page

Adds a **Toolcraft tools** section to the design system's Tools page (`/tools`):
27 creative tools, each opening in its own tab.

This folder is only about that page: its layout, the code behind it, and how
the tools are built and served. Toolcraft itself, and the source of each tool,
stay in [Toolcraft's own repo](https://github.com/pixel-point/toolcraft).

![The Tools page with the Toolcraft section](screenshots/tools-page.png)

**The page is already in the app** (in `main` since `348675f`). What's left is to [build the tools](#build-the-tools) and
host them, because built tools are never committed.

## The page, top to bottom

| Order | Section | What changes |
| --- | --- | --- |
| 1 | Page hero | Nothing |
| 2 | Popular tools | Nothing |
| 3 | **Toolcraft tools** | **New** |
| 4 | All tools | Nothing. It moves down. |

### The new section

| Part | How it's built |
| --- | --- |
| Section | `PageSection` with `divided`, like the ones around it |
| Subtitle | "Creative tools, built with Toolcraft by Pixel Point…" It's the only credit on the page, and it stays: it links the license and the source. |
| Grid | The same as **All tools**: 1 column on phones, then 2, 3 and 4 |
| Card | `UiCard` with `compact` and `external`: illustration, title, one sentence |
| Link | Opens the tool in a new tab. `external` adds the icon and tells screen readers. |

### A tool that isn't built

Its card has no link, and says so. This stops people from landing on a missing page.

![Cards for tools that aren't built](screenshots/not-built.png)

## Build the tools

**1. Start with one,** to check your setup:

```bash
node toolcraft-tools/build.mjs mesh-gradient
```

**2. Look at it.** Start the app, open `/tools` and select **Mesh gradient**:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

**3. Build the rest.** The first time downloads several GB, so leave it running:

```bash
npm run tools:build
```

## Put it live

The tools are plain files. They need their own web address, so they can't read
the design system's storage or keys.

- [ ] Upload `frontend/public/toolcraft/` to the tools' address, for example `https://tools.example.com/toolcraft/`
- [ ] Set `VITE_TOOLCRAFT_ORIGIN=https://tools.example.com` when you build the app
- [ ] Make `/toolcraft/<id>/` serve that folder's `index.html`
- [ ] Send `Access-Control-Allow-Origin: *` for `/toolcraft/*`. Without it, every card says "Not built yet".

More detail: [`toolcraft-tools/README.md`](https://github.com/adamstavely/cautious-lamp/blob/main/toolcraft-tools/README.md#hosting).

## Add, change or remove a tool

Each tool is one small file, `toolcraft-tools/<id>/tool.json`. The page reads its cards from those files, so you never edit the page.

| To | Do this |
| --- | --- |
| Change a title, sentence or illustration | Edit its `tool.json` |
| Add a tool | Add a folder with a `tool.json` ([the fields](https://github.com/adamstavely/cautious-lamp/blob/main/toolcraft-tools/README.md#adding-a-tool)), then build it |
| Remove a tool | Delete its folder |

After any of these, update the cards:

```bash
node toolcraft-tools/build.mjs --catalog
```

## What's in here

| Path | What it is |
| --- | --- |
| `frontend/src/data/toolcraftCatalog.json` | The cards. Generated, so don't edit it by hand. |
| `frontend/src/services/toolcraftTools.js` | Each tool's address, and whether it's built |
| `frontend/src/components/toolcraft/ToolcraftCredit.vue` | The credit in the subtitle |
| `frontend/toolcraftHosting.js` | Serves the tools on port 5175 while you develop |
| `frontend/tests/toolcraftTools.test.js` | Tests for all of the above |
| `toolcraft-tools/` | One `tool.json` per tool, and the build script |
| `wiring.patch` | The edits to the six files above |

## Verified

Added to clean copies of two older versions (`8ec18e5` and `ba54629`): the
patch applies, the full test suite, the style, component and icon checks and
the build pass, and the cards match the 27 `tool.json` files.

The tools themselves weren't rebuilt for this handoff. In the first picture, the tools are shown as if they were built.
