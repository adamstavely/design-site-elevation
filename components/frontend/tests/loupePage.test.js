// The page about Loupe (/components/loupe). What it says about the tool has to stay true of components/LoupeTool.vue
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, it, vi } from 'vitest';
import { ATTRIBUTES, PARTS, SIZES } from '../src/data/loupePage.js';
import LoupePage from '../src/views/LoupeTool.vue';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

let page;
afterEach(() => page?.unmount());
const open = async () => (page = await mountView(LoupePage, { path: '/components/loupe' }));
const read = (file) => readFileSync(resolve(__dirname, '../src', file), 'utf8');

it('has every section, in order, with working links on the page', async () => {
  await open();
  const headings = [...document.querySelectorAll('h2')].map((h) => h.textContent);
  expect(headings).toEqual(['Key points', 'Turn it on', 'Anatomy of Loupe', 'What is this?', 'Which screen size am I on?', 'How is this laid out?', 'Anatomy of the panel', 'Add your component', 'Make it work for everyone', 'Sources']);
  expect([...document.querySelectorAll('.page-aside-link')].map((a) => a.textContent)).toEqual(headings.slice(1));
  const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
  expect(ids).toHaveLength(new Set(ids).size);
  for (const link of document.querySelectorAll('a[href^="#"]')) expect(ids, link.getAttribute('href')).toContain(link.getAttribute('href').slice(1));
});

it('numbers the parts of the picture as its notes do, and leaves nothing in a picture to focus', async () => {
  await open();
  const pins = [...document.querySelectorAll('#anatomy figure .ui-number')].map((n) => Number(n.textContent));
  expect(pins.sort()).toEqual(PARTS.map((_, index) => index + 1));
  for (const box of document.querySelectorAll('input')) expect(box.closest('[inert]')).toBeTruthy();
});

it('says what the tool does', () => {
  const tool = read('components/LoupeTool.vue');
  for (const { name, width } of SIZES) expect(tool).toContain(`label: '${name}', minWidth: ${width}`);
  for (const [attribute] of ATTRIBUTES) expect(tool).toContain(`'${attribute}'`);
  expect(tool).toContain('showComponentHighlights = ref(true)');
  expect(tool).toContain('showRuler = ref(true)');
  expect(tool).toContain('showLayoutInspector = ref(false)');
});

it('links only to pages that exist', async () => {
  await open();
  const routes = [...read('main.js').matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
  const links = [...document.querySelectorAll('.page-aside-related a, .page-pager a')].map((a) => a.getAttribute('href')).filter((href) => !href.startsWith('/guidelines/'));
  expect(links).toHaveLength(5);
  for (const link of links) expect(routes, link).toContain(link);
});
