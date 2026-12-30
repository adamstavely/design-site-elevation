// The section overview pages (components/overview): each shows a picture with a
// numbered list of the section's pages, then every page A to Z, with real links.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';
import OverviewIndex from '../src/components/overview/OverviewIndex.vue';
import { SECTIONS } from '../src/data/sections.js';
import AI from '../src/views/AI.vue';
import Components from '../src/views/Components.vue';
import DataViz from '../src/views/DataViz.vue';
import DesignAssets from '../src/views/DesignAssets.vue';
import HcdHub from '../src/views/HcdHub.vue';
import Patterns from '../src/views/Patterns.vue';
import Review from '../src/views/Review.vue';
import Tokens from '../src/views/Tokens.vue';
import Tools from '../src/views/Tools.vue';
import { appRouter, brokenLinkReason } from './helpers/appRoutes.js';
import { mountView } from './helpers/mountView.js';
import { flush, stubApi } from './helpers/stubApi.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const root = resolve(__dirname, '..');
const router = appRouter();
const spotExists = (name) => existsSync(resolve(root, `src/assets/illustrations/spot/${name}.svg`));
const PAGES = { '/hcd': HcdHub, '/components': Components, '/tokens': Tokens, '/patterns': Patterns, '/design-assets': DesignAssets, '/review': Review, '/data-viz': DataViz, '/tools': Tools, '/ai': AI };

let api;
let page;
beforeEach(() => {
  api = stubApi({ 'GET /patterns-library/patterns': [] });
  vi.stubGlobal('fetch', async () => ({ ok: false, status: 404, text: async () => '', headers: { get: () => null } }));
});
afterEach(() => {
  page?.unmount();
  page = null;
  api.restore();
  vi.unstubAllGlobals();
});
const open = async (component, path = '/') => {
  page = await mountView(component, { path });
  await flush();
  return page.vm.$el.parentElement;
};
const names = (nodes) => [...nodes].map((node) => node.textContent.trim());

describe.each(Object.entries(PAGES))('%s', (path, view) => {
  it('links only to pages that exist, with one h1', async () => {
    const el = await open(view, path);
    const links = [...el.querySelectorAll('.page-body a[href^="/"]:not([target])')].map((a) => a.getAttribute('href'));
    expect(links.length).toBeGreaterThan(6);
    expect(links.filter((link) => brokenLinkReason(router, link))).toEqual([]);
    expect(el.querySelectorAll('h1')).toHaveLength(1);
  });

  it('numbers the picture to match its list, and describes it in words', async () => {
    const el = await open(view, path);
    const marks = names(el.querySelectorAll('figure .picture-mark')).map(Number).sort((a, b) => a - b);
    expect(marks).toEqual(names(el.querySelectorAll('.find-parts .picture-mark')).map(Number));
    expect(marks.length).toBeGreaterThanOrEqual(4);
    expect(marks.length).toBeLessThanOrEqual(8);
    expect(el.querySelector('figure figcaption').textContent.length).toBeGreaterThan(40);
    expect(el.querySelector('figure [inert]')).not.toBeNull();
  });
});

describe('the A to Z', () => {
  it('sorts names whatever their capitals, says which links open a new tab, and shows a note where there is no link', async () => {
    const pages = [{ title: 'SVG text', to: '/tools/svg-placeholder-text' }, { title: 'apple', href: 'https://a.test' }, { title: 'Box', note: 'Not built yet' }];
    const el = await open({ render: () => h('div', [h(OverviewIndex, { pages })]) });
    const items = names(el.querySelectorAll('li'));
    expect(items[0]).toMatch(/^apple.*opens in a new tab/);
    expect(items[1]).toMatch(/^Box\s+Not built yet$/);
    expect(items[2]).toBe('SVG text');
    expect(el.querySelectorAll('li')[1].querySelector('a')).toBeNull();
  });
});

describe('sections and pictures', () => {
  it('send cards to real pages with real illustrations', () => {
    for (const { to, spot, body } of Object.values(SECTIONS)) {
      expect(brokenLinkReason(router, to)).toBeFalsy();
      expect(spotExists(spot)).toBe(true);
      expect(body).toBeTruthy();
    }
  });
  it('use every picture', () => {
    const views = Object.keys(PAGES).length;
    const pictures = readdirSync(resolve(root, 'src/components/overview/pictures')).filter((f) => readFileSync(resolve(root, 'src/components/overview/pictures', f), 'utf8').includes('<PictureWindow'));
    expect(pictures).toHaveLength(views);
  });
});

describe('Request review', () => {
  it('is a button wherever it appears, since it opens a dialog', async () => {
    const el = await open(Review, '/review');
    const buttons = [...el.querySelectorAll('.page-body button')].filter((b) => b.textContent.includes('Request review'));
    expect(buttons).toHaveLength(3);
    buttons[1].click();
    await flush();
    expect(page.state.showRequestReview).toBe(true);
  });
});
