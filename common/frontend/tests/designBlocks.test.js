// @vitest-environment node
// What each Markdown block becomes, using the sample pages in fixtures/examples
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createMarkdownRenderer } from 'vitepress';
import { describe, expect, it, vi } from 'vitest';
import { designBlocks } from '../docs/.vitepress/design-blocks/plugin.js';
import { pagesFrom } from '../docs/.vitepress/design-blocks/pages.js';
import { readingMinutes } from '../docs/.vitepress/design-blocks/hero.js';
import glossary from '../docs/.vitepress/glossary.js';

const docs = fileURLToPath(new URL('./fixtures/', import.meta.url));
// The plain renderer inside VitePress's own, so there's no extra package
const MarkdownIt = (await createMarkdownRenderer(docs)).constructor;
const page = (name) => readFileSync(`${docs}examples/${name}.md`, 'utf8');

function renderer(options = {}) {
  const md = new MarkdownIt({ html: true });
  md.use(designBlocks, { glossary, resolvePage: pagesFrom(docs), askLink: { href: '#ask', label: 'Ask in [channel]' }, onWarning: vi.fn(), ...options });
  return md;
}
const render = (src, options) => {
  const env = {};
  return { html: renderer(options).render(src, env), env };
};

describe('hero', () => {
  it('becomes frontmatter, with the title and reading time', () => {
    const { html, env } = render(page('colors'));
    expect(env.frontmatter.hero).toMatchObject({ title: 'Colors', spot: 'foundations/colors', status: 'Stable', badges: ['WCAG 2.2 AA'], updated: '2026-12-12' });
    expect(env.frontmatter.hero.readingMinutes).toBeGreaterThanOrEqual(1);
    expect(env.frontmatter.title).toBe('Colors');
    expect(html).not.toContain('::: hero');
  });
  it('works after YAML frontmatter, and drops a repeated # title', () => {
    const { html, env } = render('---\nlayout: doc\n---\n::: hero\ndescription: Hi\nreading-time: 4\n:::\n\n# Buttons\n\nText.');
    expect(env.frontmatter.hero).toMatchObject({ title: 'Buttons', readingMinutes: 4 });
    expect(html).not.toContain('<h1');
  });
  it('counts reading time at 200 words a minute, leaving code out', () => {
    expect(readingMinutes('word '.repeat(1000))).toBe(5);
    expect(readingMinutes('word '.repeat(200) + '\n```\n' + 'code '.repeat(2000) + '\n```\n')).toBe(1);
  });
});

describe('container blocks', () => {
  it('pairs do and don’t, with their marks', () => {
    const { html } = render(page('colors'));
    expect(html).toMatch(/<div class="md-block md-rules md-rules--2">.*md-rule--do.*✓.*Do.*md-rule--dont.*✕.*Don’t/s);
  });
  it('renders callouts, including VitePress’s names', () => {
    expect(render('::: tip Remember\nHi\n:::').html).toContain('md-callout--tip');
    expect(render('::: warning\nHi\n:::').html).toContain('md-callout--caution');
    expect(render('::: accessibility\nHi\n:::').html).toContain('md-callout--accessibility');
  });
  it('leaves other ::: blocks alone', () => {
    expect(render('::: details More\nHi\n:::').html).not.toContain('md-block');
  });
  it('renders questions with topics, answers in Markdown, and the ask link', () => {
    const { html } = render(page('tabs'));
    expect(html).toContain('<details class="md-faq__item" id="q-can-i-put-tabs-inside-tabs">');
    expect(html).toContain('<span class="md-faq__topic">Nesting</span>');
    expect(html).toContain('Ask in [channel] →');
  });
  it('renders keys as keycaps, with arrows read out', () => {
    const { html } = render(page('tabs'));
    expect(html).toContain('<kbd aria-label="Left arrow">←</kbd>');
    expect(html).toContain('<td class="md-keys__when">Always</td>');
  });
  it('puts the anatomy preview in the page as Vue, numbered to match', () => {
    const { html } = render(page('tabs'));
    expect(html).toContain('<div class="md-preview__mount"><UiButton variant="primary" icon="plus">New project</UiButton></div>');
    expect(html).toMatch(/<li data-part="container"><span class="md-num" aria-hidden="true">1<\/span>/);
    expect(html).toMatch(/<li data-part="label" data-selector=".ui-button-icon \+ span"><span class="md-num" aria-hidden="true">3<\/span><span><strong>Label<\/strong><span class="md-anatomy__desc">A verb in sentence case/);
  });
  it('resolves related cards from each page’s own hero', () => {
    const { html } = render(page('colors'));
    expect(html).toContain('<a class="md-related__card" href="/examples/color-contrast.html"><span class="md-related__art"><DocSpot name="guidelines/color-contrast" /></span><span class="md-related__title">Contrast');
  });
  it('builds code tabs with linked tabs and panels', () => {
    const { html } = render(page('tabs'));
    expect(html).toMatch(/role="tab" id="(md-ct-\d+)-t0" aria-controls="\1-p0" aria-selected="true"/);
    expect(html).toMatch(/role="tabpanel" id="md-ct-\d+-p1" aria-labelledby="md-ct-\d+-t1" data-lang="html" hidden/);
  });
  it('renders checklists, before and after, in the wild and downloads', () => {
    const { html } = render(page('empty-states'));
    expect(html).toContain('data-md-checklist="before-you-ship-an-empty-state"');
    expect(html).toContain('data-md-ba');
    expect(html).toContain('<span class="md-wild__note"><span aria-hidden="true">✓</span> Names the next step in the button</span>');
    expect(html).toContain('Open in Figma');
  });
});

describe('fenced blocks', () => {
  it('names tokens as CSS variables, for the browser to fill in', () => {
    const { html } = render(page('colors'));
    expect(html).toContain('<li data-md-color="var(--tc-accent)">');
    expect(html).toContain('data-md-color="var(--tc-status-success-fg)" data-against="var(--tc-surface-base)"');
  });
  it('highlights what changed in a migration', () => {
    const { html } = render(page('tabs'));
    expect(html).toContain('<mark>Tabs variant=&quot;pill&quot;</mark>');
    expect(html).toContain('<mark>Segmented</mark>');
    expect(html).toContain('Affects anyone using pill tabs.');
  });
  it('sets up the contrast checker and motion example', () => {
    expect(render(page('color-contrast')).html).toContain('value="accent-text" data-input="text"');
    expect(render(page('empty-states')).html).toContain('data-duration="1400ms"');
  });
  it('leaves ordinary code fences to the renderer', () => {
    expect(render('```js\nconst a = 1\n```').html).toContain('<code class="language-js">');
  });
});

describe('inline', () => {
  it('shows glossary terms with their definition', () => {
    const { html } = render(page('colors'));
    expect(html).toMatch(/<span class="md-term" data-md-term><button type="button" class="md-term__word" aria-describedby="(md-term-\d+)">contrast ratio<\/button><span role="tooltip" id="\1"/);
  });
  it('warns about unknown terms and leaves the words', () => {
    const onWarning = vi.fn();
    const { html } = render('A [[mystery]] term.', { onWarning });
    expect(html).toContain('A mystery term.');
    expect(onWarning).toHaveBeenCalledWith('Glossary has no “mystery”', undefined);
  });
  it('renders badges', () => {
    const { html } = render(page('tabs'));
    expect(html).toContain('<span class="md-badge md-badge--violet">Beta</span>');
    expect(html).toContain('New in 3.1');
    expect(html).toContain('<span class="md-badge md-badge--warning">Deprecated</span> <span class="md-deprecated">Use the segmented control</span>');
  });
  it('numbers citations and lists them under Sources', () => {
    const { html } = render(page('colors'));
    expect(html).toContain('<sup class="md-fn"><a href="#md-fn-wcag-contrast" id="md-fnref-wcag-contrast-1" aria-label="Source 1">[1]</a></sup>');
    expect(html).toMatch(/<h2[^>]*>Sources<\/h2>\s*<ol class="md-block md-sources"><li id="md-fn-wcag-contrast">/);
    expect(html).toContain('https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html');
    expect(html).not.toContain('[^wcag');
  });
  it('turns captioned images into figures, out of their paragraph', () => {
    const { html } = render('![A card](card.png "Focus is as clear as hover")');
    expect(html.trim()).toMatch(/^<figure class="md-block md-figure"><button[^>]*data-md-zoom[^>]*><img src="card.png" alt="A card" loading="lazy">/);
    expect(html).toContain('<figcaption>Focus is as clear as hover</figcaption>');
  });
  it('leaves images without a caption alone', () => {
    expect(render('![A card](card.png)').html).toBe('<p><img src="card.png" alt="A card"></p>\n');
  });
});
