// The Data viz guides (docs/data-viz) and their pictures (the VitePress theme's design-blocks/data-viz)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { h, nextTick, provide } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { componentCites, parseSources, renderSources } from '../docs/.vitepress/design-blocks/sources.js';
import AnatomyPicture from '../docs/.vitepress/theme/design-blocks/demos/AnatomyPicture.vue';
import DashboardChoices from '../docs/.vitepress/theme/design-blocks/data-viz/DashboardChoices.vue';
import DashboardPlan from '../docs/.vitepress/theme/design-blocks/data-viz/DashboardPlan.vue';
import DashboardTypeTabs from '../docs/.vitepress/theme/design-blocks/data-viz/DashboardTypeTabs.vue';
import PatternPairs from '../docs/.vitepress/theme/design-blocks/data-viz/PatternPairs.vue';
import PatternQuestions from '../docs/.vitepress/theme/design-blocks/data-viz/PatternQuestions.vue';
import TypeChooser from '../docs/.vitepress/theme/design-blocks/data-viz/TypeChooser.vue';
import TypeFamilies from '../docs/.vitepress/theme/design-blocks/data-viz/TypeFamilies.vue';
import { PATTERN_GROUPS, patternGroup } from '../docs/.vitepress/theme/design-blocks/data-viz/data/dashboardPatterns.js';
import { CHOICES } from '../docs/.vitepress/theme/design-blocks/data-viz/data/dashboardProcess.js';
import { DASHBOARD_TYPES, TYPE_FAMILIES, TYPE_PATTERNS } from '../docs/.vitepress/theme/design-blocks/data-viz/data/dashboardTypes.js';
import { mountView } from './helpers/mountView.js';

vi.mock('vitepress', () => ({ withBase: (path) => `/guidelines${path}` }));

const root = resolve(__dirname, '..');
const DIR = resolve(root, 'docs/data-viz');
const PICTURES = resolve(root, 'docs/.vitepress/theme/design-blocks/data-viz');
const SVGS = resolve(root, 'public/svgs/data-viz');
const read = (name) => readFileSync(resolve(DIR, `${name}.md`), 'utf8');
const all = (selector, from = document) => [...from.querySelectorAll(selector)];

let page;
afterEach(() => {
  page?.unmount();
  page = null;
  window.location.hash = '';
  vi.unstubAllGlobals();
});
const show = async (picture, { hash = '', props = {} } = {}) => {
  window.location.hash = hash;
  page = await mountView({ render: () => h(picture, props) });
  await nextTick();
};

describe.each(readdirSync(DIR).map((file) => basename(file, '.md')))('%s', (name) => {
  const pictures = [...read(name).matchAll(/^<(\w+)([^>]*)\/>/gm)];

  it('shows only pictures the site has', () => {
    for (const [, picture] of pictures) expect([PICTURES, resolve(PICTURES, '../demos')].some((dir) => existsSync(resolve(dir, `${picture}.vue`))), picture).toBe(true);
  });

  it('cites every source, and links each one back to where it is cited', () => {
    const state = { sources: new Map(), warnings: [] };
    const body = componentCites(parseSources(read(name), state), state);
    for (const [, id] of body.matchAll(/\[\^([\w-]+)\]/g)) state.sources.get(id).refs++;
    expect(state.warnings).toEqual([]);
    expect(state.sources.size).toBeGreaterThan(3);
    expect([...state.sources.values()].filter((source) => !source.refs)).toEqual([]);
    expect(renderSources(state).match(/md-sources__back/g)).toHaveLength(state.sources.size);
  });
});

it('gives a picture the numbers of its sources, and warns about one that is not listed', () => {
  const state = { sources: new Map([['a', { id: 'a', number: 1, refs: 0 }]]), warnings: [] };
  expect(componentCites('<Pairs cites="a b" />', state)).toBe('<Pairs :cites="{&quot;a&quot;:{&quot;number&quot;:1,&quot;ref&quot;:&quot;md-fnref-a-1&quot;}}" />');
  expect(state.warnings).toEqual(['No source “b” for Pairs']);
});

it.each([
  ['TypeFamilies', TypeFamilies, 'segel'],
  ['PatternPairs', PatternPairs, 'process'],
  ['PatternQuestions', PatternQuestions, 'process'],
])('%s numbers its source, with one place for it to link back to', async (_, picture, id) => {
  const cites = { [id]: { number: 2, ref: `md-fnref-${id}-1` } };
  await show({ setup: () => (provide('guide-cites', { cites, shown: new Set() }), () => h(picture)) });
  const links = all(`a[href="#md-fn-${id}"]`);
  expect(links.length).toBeGreaterThan(0);
  expect(links.filter((link) => link.id)).toHaveLength(1);
  expect(links[0].getAttribute('aria-label')).toBe('Source 2');
  expect(document.body.textContent).not.toContain('[^');
});

it.each(['chart', 'dashboard'])('the numbered picture of a %s is described, with a pin for each note in the guide', async (name) => {
  await show(AnatomyPicture, { props: { name } });
  expect(document.querySelector('[role="img"]').getAttribute('aria-label').length).toBeGreaterThan(40);
  const notes = read(name === 'chart' ? 'charts' : 'dashboard-patterns').match(/^::: annotated[\s\S]*?^:::$/m)[0].match(/^\d+\. /gm);
  expect(all('.ui-number')).toHaveLength(notes.length);
});

describe('Types of dashboards', () => {
  it('has six types in two families, each with a drawing', () => {
    expect(TYPE_FAMILIES.flatMap((family) => family.types)).toEqual(DASHBOARD_TYPES.map((type) => type.id));
    for (const { id } of DASHBOARD_TYPES) expect(existsSync(resolve(SVGS, `types/${id}.svg`))).toBe(true);
    for (const [, types] of TYPE_PATTERNS) for (const id of types) expect(DASHBOARD_TYPES.map((type) => type.id)).toContain(id);
  });

  it.each(DASHBOARD_TYPES)('opens $name from a link, with a note for each number on its picture', async ({ id, name, notes }) => {
    await show(DashboardTypeTabs, { hash: `#${id}` });
    const tab = document.querySelector('[role="tab"][aria-selected="true"]');
    expect(tab.textContent.trim()).toBe(name);
    expect(document.activeElement).toBe(tab);
    const panel = document.querySelector('[role="tabpanel"]');
    expect(all('figure .ui-number', panel).map((el) => Number(el.textContent)).sort()).toEqual(notes.map((_, index) => index + 1));
    expect(all('.note-title', panel).map((el) => el.textContent)).toEqual(notes.map((note) => note.title));
  });

  it('opens a type when a link on the page changes the address', async () => {
    await show(DashboardTypeTabs);
    window.location.hash = '#magazine';
    window.dispatchEvent(new Event('hashchange'));
    await vi.waitFor(() => expect(document.querySelector('[role="tab"][aria-selected="true"]').textContent.trim()).toBe('Magazine'));
  });

  it('"Which one do you need?" links to each type', async () => {
    await show(TypeChooser);
    expect(all('td a').map((link) => link.getAttribute('href')).sort()).toEqual(DASHBOARD_TYPES.map(({ id }) => `#${id}`).sort());
  });
});

describe('Dashboard patterns', () => {
  it('has 44 patterns in eight groups, each with a drawing', async () => {
    expect(PATTERN_GROUPS).toHaveLength(8);
    const patterns = PATTERN_GROUPS.flatMap((group) => group.patterns);
    expect(new Set(patterns.map((pattern) => pattern.drawing)).size).toBe(44);
    for (const { drawing } of patterns) expect(existsSync(resolve(SVGS, `patterns/${drawing}.svg`)), drawing).toBe(true);
    await show(PatternQuestions);
    expect(all('details .pattern-name')).toHaveLength(44);
  });

  it('keeps the addresses other pages link to, and opens the question they name', async () => {
    expect(PATTERN_GROUPS.map((group) => group.id)).toEqual(['data-information', 'screenspace', 'visual-representations', 'meta-information', 'structure', 'page-layout', 'interactions', 'color']);
    await show(PatternQuestions, { hash: '#structure' });
    expect(all('details[open]').map((el) => el.id)).toEqual(['data-information', 'screenspace', 'structure']);
    expect(document.activeElement).toBe(document.querySelector('#structure > summary'));
  });
});

describe('Dashboard design process', () => {
  it('links each choice to its patterns', async () => {
    await show(DashboardChoices);
    CHOICES.forEach((choice, index) => {
      const link = all('.choice')[index].querySelector('a');
      const group = patternGroup(choice.group);
      expect(link.getAttribute('href')).toBe(`/guidelines/data-viz/dashboard-patterns#${group.id}`);
      expect(link.textContent).toContain(`${group.patterns.length} patterns for ${choice.group}`);
    });
    for (const [, id] of read('dashboard-design').matchAll(/\]\(#(choice-[\w-]+)\)/g)) expect(document.getElementById(id), id).toBeTruthy();
  });

  it('copies the plan with what people typed, and says so', async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    await show(DashboardPlan);
    const who = document.querySelector('.plan input');
    who.value = 'Sam, at the front desk';
    who.dispatchEvent(new Event('input'));
    all('button').find((button) => button.textContent.includes('Copy the plan')).click();
    await vi.waitFor(() => expect(all('[aria-live]').map((el) => el.textContent)).toContain('Plan copied'));
    expect(writeText.mock.calls[0][0]).toContain('Who is it for?\nSam, at the front desk\n\nWhat will they decide?');
  });

  it('has twenty tips', () => {
    expect(read('dashboard-design').match(/^::: cards 2 heads checks\n([\s\S]*?)^:::$/m)[1].match(/^- /gm)).toHaveLength(20);
  });
});
