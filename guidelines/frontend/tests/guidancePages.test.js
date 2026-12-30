// The newer guides are rendered by VitePress only: the app opens them there, and has no copy or reader for them
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { describe, expect, it, vi } from 'vitest';
import DocumentationDrawer from '../src/components/DocumentationDrawer.vue';
import { mountView } from './helpers/mountView.js';
import { GUIDANCE_PAGES, guidanceRoutes, guidanceUrl } from '../src/data/guidancePages.js';

const root = resolve(__dirname, '..');

describe.each(Object.entries(GUIDANCE_PAGES))('%s', (path, page) => {
  it('is a page of the guidance site, with no copy in the app', () => {
    expect(existsSync(resolve(root, `docs${page}.md`))).toBe(true);
    expect(existsSync(resolve(root, `public/docs${page}.md`))).toBe(false);
  });

  it('opens on the guidance site, from the app and from its own address', async () => {
    const site = { assign: vi.fn(), replace: vi.fn() };
    const home = { path: '/', component: { render: () => null } };
    const make = () => createRouter({ history: createMemoryHistory(), routes: [home, ...guidanceRoutes(site)] });

    const router = make();
    await router.push('/');
    await router.push(`${path}#sources`);
    expect(site.assign).toHaveBeenCalledWith(`${guidanceUrl(page)}#sources`);
    expect(router.currentRoute.value.path).toBe('/');

    await make().push(path);
    expect(site.replace).toHaveBeenCalledWith(guidanceUrl(page));
  });
});

it('uses the built page when the app is deployed, and the docs server in development', () => {
  expect(guidanceUrl('/guidelines/privacy', false)).toBe('/guidelines/guidelines/privacy.html');
  expect(guidanceUrl('/guidelines/privacy', true)).toBe('http://localhost:5175/guidelines/guidelines/privacy');
});

it('never hands them to the app’s Markdown reader from the section guide', async () => {
  const onNavigateDoc = vi.fn();
  const page = await mountView({ render: () => h(DocumentationDrawer, { isOpen: true, onNavigateDoc }) }, { path: '/guidelines' });
  const push = vi.spyOn(page.router, 'push').mockResolvedValue();
  const item = () => [...document.querySelectorAll('.drawer-item')].find((el) => el.textContent.includes('Privacy and Sensitive Data'));
  await vi.waitFor(() => expect(item()).toBeTruthy());
  item().click();
  expect(push).toHaveBeenCalledWith('/guidelines/privacy');
  expect(onNavigateDoc).not.toHaveBeenCalled();
  page.unmount();
});
