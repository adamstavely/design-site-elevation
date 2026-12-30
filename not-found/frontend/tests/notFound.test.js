// The "page not found" pages: guessing which page an address meant, and what the app's page and the report link do with it
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { buildSearchIndex } from '../src/router/searchIndex.js';
import { closestPages } from '../src/utils/closestPages.js';
import { spotFor } from '../src/utils/pageSpots.js';
import NotFound from '../src/views/NotFound.vue';
import RoadmapFeedback from '../src/views/RoadmapFeedback.vue';
import { appRouter } from './helpers/appRoutes.js';
import { mountView } from './helpers/mountView.js';

const index = buildSearchIndex(appRouter()).filter((entry) => !entry.path.startsWith('/admin'));
const guess = (address) => closestPages(address, index).map((page) => page.path);

let page;
afterEach(() => {
  page?.unmount();
  page = null;
});

describe('closest pages', () => {
  it.each([
    ['/tools/colour-contrast', '/tools/color-contrast'],
    ['/tools/color-contrst', '/tools/color-contrast'],
    ['/color-contrast', '/tools/color-contrast'],
    ['/getting-started/instalation', '/getting-started/installation'],
    ['/hcd/user-reserch', '/hcd/research'],
    ['/Tools/Color-Contrast.html', '/tools/color-contrast'],
  ])('%s suggests %s', (address, path) => {
    expect(guess(address)).toContain(path);
  });

  it('puts the page in the same section first', () => {
    expect(guess('/tools/colour-contrast')[0]).toBe('/tools/color-contrast');
  });

  it('suggests at most three, and nothing when nothing is close', () => {
    expect(guess('/tools/colour').length).toBeLessThanOrEqual(3);
    for (const address of ['/', '/zzzzzz', '/no-such-page', '/12345', '/%']) expect(guess(address)).toEqual([]);
  });
});

describe('page illustrations', () => {
  it('finds a page its own, and only ones that exist', () => {
    expect(spotFor('/tools/color-contrast')).toBe('tools/color-contrast-checker');
    expect(spotFor('/getting-started/quick-start')).toBe('site/quick-start');
    expect(spotFor('/nothing/like-this')).toBe('');
    const named = index.map((entry) => spotFor(entry.path)).filter(Boolean);
    expect(named.length).toBeGreaterThan(50);
    expect(named.filter((name) => !existsSync(resolve(__dirname, `../src/assets/illustrations/spot/${name}.svg`)))).toEqual([]);
  });
});

describe("the app's page", () => {
  const open = async (path, routes = []) => {
    page = await mountView(NotFound, { path, routes });
    await nextTick();
    return page.vm.$el.parentElement;
  };

  it('offers the closest page first, and names the address in the report link', async () => {
    const el = await open('/tools/colour-contrast', [{ path: '/tools/color-contrast', component: { render: () => null } }]);
    expect(el.querySelector('h1').textContent).toBe('We can’t find that page');
    expect(el.querySelector('code').textContent).toBe('/tools/colour-contrast');
    expect(el.textContent.replace(/\s+/g, ' ')).toContain('/tools/colour-contrast but it looks a lot like this one.');
    expect(el.textContent).toContain('Did you mean this?');
    const links = [...el.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
    expect(links.filter((href) => href === '/tools/color-contrast')).toHaveLength(2);
    expect(links).toContain('/feedback?broken-link=/tools/colour-contrast');
  });

  it('says 404, with the map', async () => {
    await open('/tools/colour-contrast');
    const hero = document.querySelector('.hero-panel');
    expect(hero.querySelector('.hero-panel-eyebrow').textContent).toBe('404 Page not found');
    // Pictures load on their own, a moment after the page
    await vi.waitFor(() => expect(hero.querySelector('.tcs-site-off-the-map')).toBeTruthy());
  });

  it('has no suggestions to show when nothing is close', async () => {
    const el = await open('/zzzzzz');
    expect(el.textContent).not.toContain('Did you mean');
    expect(el.textContent).toContain('Search the design system');
  });
});

describe('reporting a broken link', () => {
  // jsdom has no dialogs
  HTMLDialogElement.prototype.showModal ??= function showModal() { this.open = true; };
  HTMLDialogElement.prototype.close ??= function close() { this.open = false; };

  it('opens the issue form with the address filled in', async () => {
    page = await mountView(RoadmapFeedback, { path: '/feedback?broken-link=/tools/colour-contrast' });
    expect(page.state.showIssueModal).toBe(true);
    expect(page.state.issueForm.title).toBe('Broken link: /tools/colour-contrast');
    expect(page.state.issueForm.description).toContain('/tools/colour-contrast');
  });

  it('leaves the form closed otherwise', async () => {
    page = await mountView(RoadmapFeedback, { path: '/feedback' });
    expect(page.state.showIssueModal).toBe(false);
  });
});

describe("the guidelines site's page", () => {
  it('starts from pages that exist', () => {
    const source = readFileSync(resolve(__dirname, '../docs/.vitepress/theme/DocNotFound.vue'), 'utf8');
    const links = [...source.matchAll(/withBase\('\/([a-z-]+)\.html'\)/g)].map((m) => m[1]);
    expect(links).toHaveLength(6);
    expect(links.filter((name) => !existsSync(resolve(__dirname, `../docs/${name}.md`)))).toEqual([]);
  });
});
