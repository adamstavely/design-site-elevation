// Component pages (/components/<slug>): one template for all of them, filled in
// from data/components/. Status, versions and files come from the server, and
// what it doesn't have is left out, never made up.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ComponentDetail from '../src/views/ComponentDetail.vue';
import { componentPage } from '../src/composables/useComponentPatternStatus.js';
import { COMPONENT_LINKS, componentPages } from '../src/data/componentPages.js';
import { PAGES } from '../src/router/searchIndex.js';
import { fail, flush, stubApi } from './helpers/stubApi.js';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const entry = (version, description, more = {}) => ({ id: version, version, action: 'updated', entityName: 'Input', createdAt: `2026-0${version[0]}-12T12:00:00.000Z`, changes: [{ description }], ...more });

let api;
let page;
let responses;

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  responses = {
    'GET /api/v1/components/input': { id: 'input', name: 'Input', status: 'in-progress' },
    'GET /api/v1/changelog/components/input': [entry('1.0', 'First version', { action: 'created' }), entry('2.0', 'Renamed a setting', { breaking: true }), entry('3.0', 'Added units'), entry('4.0', 'Darker border')],
    'GET /api/v1/component-metadata': { input: { links: { docs: '/components', github: 'https://github.com/acme/ds/Input' } } },
  };
  api = stubApi(responses);
});

afterEach(() => {
  page?.unmount();
  page = null;
  api.restore();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const open = async (slug = 'text-input') => {
  page = await mountView(ComponentDetail, { path: `/components/${slug}` });
  await flush();
  await flush();
};
const headings = () => [...document.querySelectorAll('h2')].map((h) => h.textContent);
const section = (id) => document.querySelector(`#${id}`)?.textContent.replace(/\s+/g, ' ') ?? '';
const field = (name) => [...document.querySelectorAll('.try-settings label')].find((l) => l.textContent.includes(name)).control;
const code = () => document.querySelector('#try [role="tabpanel"]').textContent;

describe.each(componentPages)('The $title page', ({ slug, title, id, anatomy, choices, related, kinds, tryIt, sources }) => {
  it('has every section, in order, and no broken numbers or links on the page', async () => {
    await open(slug);
    expect([...document.querySelectorAll('h1')].map((h) => h.textContent)).toEqual([title]);
    const always = ['Key points', tryIt && 'Try it', anatomy.title, kinds && 'Kinds', 'States, one by one', 'Easy to get wrong', 'Settings', 'Is this the one you need?', 'Make it work for everyone', 'Before you ship'];
    expect(headings().filter((h) => !['What’s changed', 'Get the files'].includes(h))).toEqual([...always, sources.length && 'Sources'].filter(Boolean));
    expect(anatomy.title).toMatch(/^Anatomy of an? /);
    expect([...document.querySelectorAll('.page-aside-link')].map((a) => a.textContent)).toEqual(headings().slice(1));
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    expect(ids).toHaveLength(new Set(ids).size);
    for (const link of document.querySelectorAll('a[href^="#"]')) expect(ids, link.getAttribute('href')).toContain(link.getAttribute('href').slice(1));
    expect([...document.querySelectorAll('.anatomy-notes, .moments, .everyone, .ship')].map((e) => e.textContent).join()).not.toMatch(/\[\w+\+?\]|`/);
  });

  it('numbers its picture, its code and its notes the same way', async () => {
    await open(slug);
    const all = anatomy.notes.map((_, index) => index + 1);
    expect(anatomy.code.map(([number]) => number).filter(Boolean)).toEqual(all);
    expect([...document.querySelectorAll('.anatomy-picture .ui-number')].map((n) => Number(n.textContent))).toEqual(all);
    expect(anatomy.alt).toBeTruthy();
  });

  it('can be found, and links only to pages that exist', () => {
    const routes = [...readFileSync(resolve(__dirname, '../src/main.js'), 'utf8').matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
    const to = `/components/${slug}`;
    for (const link of [to, ...COMPONENT_LINKS.map((l) => l.to), ...choices.flatMap((c) => c.to ?? []), ...related.map((r) => r.to)]) expect(routes, link).toContain(link);
    expect(componentPage(id)).toBe(to);
    expect(PAGES[to].title).toBe(title);
    for (const file of ['components/DocumentationDrawer.vue', 'views/Components.vue']) expect(readFileSync(resolve(__dirname, '../src', file), 'utf8'), file).toContain(`'${to}'`);
  });
});

describe('What the server knows', () => {
  it('fills in the status, the version, the last three changes and the files', async () => {
    await open();
    const hero = document.querySelector('.hero-panel').textContent;
    expect(hero).toContain('In progress');
    expect(hero).toContain('Version 4.0');
    expect(section('changes')).toMatch(/4\.0.*Darker border.*3\.0.*Added units.*2\.0.*Renamed a setting.*Needs a change/);
    expect(section('changes')).not.toContain('First version');
    expect([...document.querySelectorAll('#files a')].map((a) => a.href)).toEqual(['https://github.com/acme/ds/Input']);
    expect(section('files')).not.toContain('Figma');
  });

  it('leaves out what it can’t load', async () => {
    for (const key of Object.keys(responses)) responses[key] = fail(503, 'Elasticsearch is unavailable');
    await open();
    expect(document.querySelector('.hero-panel').textContent).not.toMatch(/In progress|Version/);
    expect(headings()).not.toContain('What’s changed');
    expect(headings()).not.toContain('Get the files');
    expect(document.querySelectorAll('[role="alert"]:not([inert] *)')).toHaveLength(0);
  });
});

describe('Try it', () => {
  const change = async (name, value) => {
    const el = field(name);
    if (el.type === 'checkbox') el.click();
    else {
      el.value = value;
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    }
    await flush();
  };

  it('changes the component and the code together', async () => {
    await open();
    const input = () => document.querySelector('.try-card input');
    expect(code()).toContain('label="Email"');
    await change('Label', 'Say "hi" & <go>');
    expect(document.querySelector('.try-card label').textContent).toBe('Say "hi" & <go>');
    expect(code()).toContain('label="Say &quot;hi&quot; &amp; <go>"');
    await change('Read only');
    expect(input().readOnly).toBe(true);
    expect(code()).toContain('readonly');
    await change('Show an error');
    expect(input().getAttribute('aria-invalid')).toBe('true');
    expect(document.querySelector('.try-card [role="alert"]').textContent).toContain('like name@example.com');
    expect(code()).toContain('error="Enter an email address');
  });

  it('ties the message to the box in the plain React and HTML code', async () => {
    await open();
    for (const [index, forId] of [[1, 'htmlFor="email"'], [2, 'for="email"']]) {
      document.querySelectorAll('#try [role="tab"]')[index].click();
      await flush();
      expect(code()).toContain(forId);
      expect(code()).toContain('aria-describedby="email-hint"');
      expect(code()).toContain('<p id="email-hint">');
    }
  });
});
