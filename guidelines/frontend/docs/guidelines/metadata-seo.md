::: hero
eyebrow: Guideline · Structure
title: Metadata and SEO
description: The title, description and tags behind a page help people find it, recognize it and trust the link.
spot: guidelines/metadata-seo
reading-time: auto
:::

::: key-points
- Give every page its own title, with the most specific words first
- Write a description that says what people will get
- Keep internal and test pages out of search on purpose
:::

## Anatomy of a page’s title and description

People meet these words before they see the page.

::: annotated One page in a browser tab, a search result and a chat
<PageListing />

1. Page title: Names the tab, the search result and the bookmark. A screen reader says it first.[^title]
2. Description: May appear under the title in search. No set length, but it gets cut to fit.[^snip]
3. Share image: Shown when someone pastes the link. Don’t put key words in it
:::

## Write a good title

::: do
<ExampleLines :lines="['Plan a site visit · Field office', 'Who can host · Field office']" kind="strong" />

Page first, site second. Different on every page.
:::
::: dont
<ExampleLines :lines="['Field office | Home', 'Field office | Home']" kind="strong" />

Put the site first, or use the same title everywhere.
:::

## Tag by tag

Start with the first three. They’re on every page.

| What | Tag | Needed on | Notes |
| --- | --- | --- | --- |
| Title | `<title>` | Every page | Page · Site |
| Language | `<html lang>` | Every page | So screen readers use the right voice[^lang] |
| Viewport | `viewport` | Every page | Never turn zoom off |
| Description | `description` | Public pages | One or two sentences |
| Main address | `canonical` | Pages with two addresses | The one to show in search |
| Sharing | `og:title`, `og:image` | Pages people share | Add `og:image:alt` |
| Keep out | `robots` | Test and internal pages | `noindex` |

## Copy this

```html
<html lang="en">
<head>
  <title>Plan a site visit · Field office</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Book a visit to a field office: who can host,
    what to bring, and how far ahead to ask.">
  <link rel="canonical" href="https://agency.example/visits/plan">
</head>
```

## Keeping pages out

::: warning Hiding a page from search isn’t security
`noindex` only asks search engines to leave a page out, and they have to be able to read the page to see it.[^noidx] Anything private needs a sign-in.
:::

## Make it work for everyone

::: everyone
- {volume-2} Change the title when the page changes | “Error: Book a visit” tells people something’s wrong right away[^title2]
- {languages} Mark words in another language | `lang="es"` on a Spanish link, so it’s said the right way[^parts]
- {volume-2} Name every frame | `<iframe title="Map of our offices">`[^name]
- {eye} Say it on the page too | Most people never see the description. Don’t leave anything important there
:::

## Before you ship

::: checklist Metadata and SEO checklist
- [ ] Every page has its own title
- [ ] The title starts with the page, not the site
- [ ] The language is set
- [ ] Public pages have a description
- [ ] Headings match what the title promises
- [ ] Test sites are kept out of search
:::

## Sources

::: related aside
- [SEO tagging generator](app:/tools/seo-tagging) {tools/seo-tagging-generator}: Make the tags for a page.
- [Information architecture](/guidelines/information-architecture)
- [Writing and content](app:/getting-started/foundations/writing-content) {site/writing-content}: Words people understand the first time.
- [Accessibility](/accessibility)
:::

[^title]: W3C, WCAG 2.2, "Understanding 2.4.2: Page Titled".
  https://www.w3.org/WAI/WCAG22/Understanding/page-titled
  {accessed 2026-12-29}
[^lang]: W3C, WCAG 2.2, "Understanding 3.1.1: Language of Page".
  https://www.w3.org/WAI/WCAG22/Understanding/language-of-page
  {accessed 2026-12-29}
[^snip]: Google Search Central, "Control your snippets in search results".
  https://developers.google.com/search/docs/appearance/snippet
  {accessed 2026-12-29}
[^noidx]: Google Search Central, "Block Search indexing with noindex".
  https://developers.google.com/search/docs/crawling-indexing/block-indexing
  {accessed 2026-12-29}
[^title2]: W3C, "Understanding SC 2.4.2: Page Titled".
  https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html
  {accessed 2026-12-30}
[^parts]: W3C, "Understanding SC 3.1.2: Language of Parts".
  https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
  {accessed 2026-12-30}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
