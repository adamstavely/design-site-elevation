// The Laws of UX pages: finding a law, every law's data, and the side nav.
import { nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ICONS } from '../src/components/ui/icons.js';
import { lawsOfUX, lawsOfUXData } from '../src/data/lawsOfUX.js';
import LawDetail from '../src/views/LawDetail.vue';
import LawsOfUX from '../src/views/LawsOfUX.vue';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const flush = async () => {
  for (let i = 0; i < 5; i++) await nextTick();
};

describe('Laws of UX pages', () => {
  let page;
  afterEach(() => {
    page?.unmount();
    page = null;
  });

  it('finds laws by name or group, and says when there are none', async () => {
    page = await mountView(LawsOfUX, { path: '/hcd/laws-of-ux' });
    await flush();
    const el = page.vm.$el.parentElement;
    const names = () => [...el.querySelectorAll('a[href^="/hcd/laws-of-ux/"]')].map((a) => a.getAttribute('href').split('/').pop());
    const input = el.querySelector('input[type="search"]');
    const type = async (words) => {
      input.value = words;
      input.dispatchEvent(new Event('input'));
      await flush();
    };
    await type("hick's");
    expect(names()).toEqual(['hick-law']);
    expect(el.querySelector('[aria-live="polite"][aria-atomic]').textContent).toBe('1 law shown');
    await type('zzz');
    expect(names()).toEqual([]);
    expect(el.textContent).toContain('No laws match that');
    await type('');
    const act = [...el.querySelectorAll('button[aria-pressed]')].find((b) => b.textContent.startsWith('Act'));
    act.click();
    await flush();
    expect(act.getAttribute('aria-pressed')).toBe('true');
    expect(names()).toEqual(lawsOfUX.filter((l) => l.group === 'act').map((l) => l.id));
  });

  it('gives every law a whole page: matching pins and notes, cited sources, real icons and related laws', () => {
    const pinsOf = (parts) => parts.flatMap((p) => [p.pin, ...pinsOf((p.items ?? []).filter((i) => typeof i === 'object')), ...pinsOf(p.parts ?? [])]).filter(Boolean);
    const iconsOf = (parts) => parts.flatMap((p) => [p.icon, ...iconsOf((p.items ?? []).filter((i) => typeof i === 'object')), ...iconsOf(p.parts ?? [])]).filter(Boolean);
    const upTo = (n) => Array.from({ length: n }, (_, i) => i + 1);
    for (const law of lawsOfUX) {
      expect(pinsOf(law.page.parts), law.id).toEqual(upTo(law.page.notes.length));
      const cited = [...law.why.join(' ').matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
      // The last source is the collection, which the page cites itself
      expect(cited, law.id).toEqual(upTo(law.sources.length - 1));
      for (const source of law.sources) expect(source.url, law.id).toMatch(/^https:\/\//);
      const icons = [law.page.icon, ...law.use.map(([icon]) => icon), ...iconsOf([...law.page.parts, ...law.do[1], ...law.dont[1]])];
      expect(icons.filter((name) => !ICONS[name]), law.id).toEqual([]);
      expect(law.related.filter((id) => !lawsOfUXData[id] || id === law.id), law.id).toEqual([]);
      expect(law.scene.length, law.id).toBeGreaterThan(1);
    }
  });

  it('lists the sections of a law beside it, and moves the keyboard to one', async () => {
    page = await mountView(LawDetail, { path: '/hcd/laws-of-ux/hick-law', routes: [{ path: '/hcd/laws-of-ux/:id', component: LawDetail }] });
    await flush();
    const el = page.vm.$el.parentElement;
    // The side nav goes to sections that are on the page
    const targets = [...el.querySelectorAll('[aria-labelledby="page-aside-toc-title"] a')].map((a) => a.getAttribute('href').split('#')[1]);
    expect(targets).toHaveLength(6);
    expect(targets.filter((id) => !el.querySelector(`#${id}`))).toEqual([]);
    el.querySelector('a[href$="#why"]').click();
    await flush();
    expect(document.activeElement.id).toBe('why');
  });
});
