// The four dashboard guides (public/docs/data-viz): Markdown, with the bigger parts from components/data-viz
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { h, nextTick } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MarkdownViewer from '../src/components/MarkdownViewer.vue';
import { PATTERN_GROUPS, patternGroup } from '../src/data/dashboardPatterns.js';
import { CHOICES } from '../src/data/dashboardProcess.js';
import { DASHBOARD_TYPES, TYPE_FAMILIES, TYPE_PATTERNS } from '../src/data/dashboardTypes.js';
import { mountView } from './helpers/mountView.js';

if (!document.scrollingElement) Object.defineProperty(document, 'scrollingElement', { value: document.documentElement, configurable: true });

const PUBLIC = resolve(__dirname, '../public');
const GUIDES = ['types-of-dashboards', 'dashboard-patterns', 'dashboard-design', 'dashboard-tradeoffs'];
const read = (name) => readFileSync(resolve(PUBLIC, `docs/data-viz/${name}.md`), 'utf8');
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

let page;
beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.stubGlobal('fetch', async (url) => {
    const file = resolve(PUBLIC, `.${url}`);
    return { ok: existsSync(file), headers: { get: () => null }, text: async () => readFileSync(file, 'utf8') };
  });
});
afterEach(() => {
  page?.unmount();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const open = async (name, hash = '') => {
  const path = `/data-viz/${name}`;
  page = await mountView({ render: () => h(MarkdownViewer, { docPath: path }) }, { path: path + hash });
  await vi.waitFor(() => expect(document.querySelector('#sources')).toBeTruthy());
  await nextTick();
};

describe.each(GUIDES)('%s', (name) => {
  it('is Markdown, with every block and picture shown', async () => {
    expect(read(name)).not.toMatch(/\sstyle=|\sclass=|<div|<span|<img/);
    await open(name);
    const shown = document.body.textContent;
    expect(shown).not.toMatch(/:::|\[\^|\{accessed/);
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    // Every <Picture /> in the page is one the viewer knows
    for (const [, picture] of read(name).matchAll(/^<(\w+)/gm)) expect(document.querySelector(picture.toLowerCase()), picture).toBeNull();
  });

  it('has key points, a reading time and links to the pages either side', async () => {
    await open(name);
    expect(all('.key li')).toHaveLength(3);
    expect(document.querySelector('.hero-panel').textContent).toMatch(/\d min read/);
    expect(all('.page-pager a')).toHaveLength(2);
  });

  it('numbers its sources in one section at the end, each cited on the page', async () => {
    await open(name);
    const sources = all('.page-source');
    expect(sources).toHaveLength([...read(name).matchAll(/^\[\^[\w-]+\]:/gm)].length);
    expect(sources.filter((source) => source.textContent.includes('This page is adapted from it'))).toHaveLength(1);
    sources.forEach((source, index) => {
      const back = source.querySelector('.page-source-back').getAttribute('href').slice(1);
      expect(document.getElementById(back)?.getAttribute('href')).toBe(`#source-${index + 1}`);
    });
    for (const link of all('a[href^="#source-"]')) expect(document.querySelector(link.getAttribute('href'))).toBeTruthy();
    const ids = all('[id]').map((el) => el.id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  it('says in words what each drawing shows', async () => {
    await open(name);
    const figures = all('.markdown-content figure').filter((figure) => !figure.classList.contains('ui-rule'));
    for (const figure of figures) expect(figure.querySelector('figcaption').textContent.length).toBeGreaterThan(40);
    for (const art of all('.markdown-content .art')) expect(art.getAttribute('aria-hidden') === 'true' || art.getAttribute('aria-label').length > 40).toBe(true);
  });
});

describe('Types of dashboards', () => {
  it('has six types in two families, each with a drawing', () => {
    expect(TYPE_FAMILIES.flatMap((family) => family.types)).toEqual(DASHBOARD_TYPES.map((type) => type.id));
    for (const { id } of DASHBOARD_TYPES) expect(existsSync(resolve(PUBLIC, `svgs/data-viz/types/${id}.svg`))).toBe(true);
    for (const [, types] of TYPE_PATTERNS) for (const id of types) expect(DASHBOARD_TYPES.map((type) => type.id)).toContain(id);
  });

  it.each(DASHBOARD_TYPES)('opens $name from a link, with a note for each number on its picture', async ({ id, name, notes }) => {
    await open('types-of-dashboards', `#${id}`);
    const tab = document.querySelector('[role="tab"][aria-selected="true"]');
    expect(tab.textContent.trim()).toBe(name);
    expect(document.activeElement).toBe(tab);
    const panel = document.querySelector('[role="tabpanel"]');
    expect(all('figure .ui-number', panel).map((el) => Number(el.textContent)).sort()).toEqual(notes.map((_, index) => index + 1));
    expect(all('.note-title', panel).map((el) => el.textContent)).toEqual(notes.map((note) => note.title));
  });

  it('opens a type from "Which one do you need?"', async () => {
    await open('types-of-dashboards');
    all('td a').find((link) => link.textContent.trim() === 'Magazine').click();
    await vi.waitFor(() => expect(document.querySelector('[role="tab"][aria-selected="true"]').textContent.trim()).toBe('Magazine'));
  });
});

describe('Dashboard patterns', () => {
  it('has 44 patterns in eight groups, each with a drawing', async () => {
    expect(PATTERN_GROUPS).toHaveLength(8);
    const patterns = PATTERN_GROUPS.flatMap((group) => group.patterns);
    expect(new Set(patterns.map((pattern) => pattern.drawing)).size).toBe(44);
    for (const { drawing } of patterns) expect(existsSync(resolve(PUBLIC, `svgs/data-viz/patterns/${drawing}.svg`)), drawing).toBe(true);
    await open('dashboard-patterns');
    expect(all('details .pattern-name')).toHaveLength(44);
  });

  it('keeps the addresses other pages link to, and opens the question they name', async () => {
    expect(PATTERN_GROUPS.map((group) => group.id)).toEqual(['data-information', 'screenspace', 'visual-representations', 'meta-information', 'structure', 'page-layout', 'interactions', 'color']);
    await open('dashboard-patterns', '#structure');
    expect(all('details[open]').map((el) => el.id)).toEqual(['data-information', 'screenspace', 'structure']);
    expect(document.activeElement).toBe(document.querySelector('#structure > summary'));
  });
});

describe('Dashboard design process', () => {
  it('links each choice to its patterns', async () => {
    await open('dashboard-design');
    CHOICES.forEach((choice, index) => {
      const link = all('.choice')[index].querySelector('a');
      const group = patternGroup(choice.group);
      expect(link.getAttribute('href')).toBe(`/data-viz/dashboard-patterns#${group.id}`);
      expect(link.textContent).toContain(`${group.patterns.length} patterns for ${choice.group}`);
    });
    for (const link of all('.rows a')) expect(document.getElementById(link.getAttribute('href').split('#')[1])).toBeTruthy();
  });

  it('copies the plan with what people typed, and says so', async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    await open('dashboard-design');
    const who = document.querySelector('.plan input');
    who.value = 'Sam, at the front desk';
    who.dispatchEvent(new Event('input'));
    all('button').find((button) => button.textContent.includes('Copy the plan')).click();
    await vi.waitFor(() => expect(all('[aria-live]').map((el) => el.textContent)).toContain('Plan copied'));
    expect(writeText.mock.calls[0][0]).toContain('Who is it for?\nSam, at the front desk\n\nWhat will they decide?');
  });

  it('has twenty tips', async () => {
    await open('dashboard-design');
    expect(all('.cards .check')).toHaveLength(20);
  });
});
