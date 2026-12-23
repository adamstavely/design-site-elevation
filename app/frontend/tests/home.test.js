// The homepage: every link goes to a real page, the role tabs and the button
// demo work, and the measurements it draws are still UiButton's own.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { nextTick } from 'vue';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import Home from '../src/views/Home.vue';
import { buttonSizes, more, roles, tools } from '../src/components/home/home-content.js';
import { mountView } from './helpers/mountView.js';

const src = join(__dirname, '../src');
let page;

beforeEach(async () => {
  // jsdom has no media queries; "reduce" also keeps the animation from running
  window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
  page = await mountView(Home);
});
afterEach(() => {
  page.unmount();
  document.body.innerHTML = '';
});

const byText = (selector, text) => [...document.querySelectorAll(selector)].find((el) => el.textContent.trim().startsWith(text));

describe('homepage', () => {
  it('has one h1, which names the document', () => {
    expect([...document.querySelectorAll('h1')].map((h) => h.textContent)).toEqual(['Unifying the mission, by design.']);
    expect(document.title).toContain('Unifying the mission');
  });

  it('links only to routes that exist, with illustrations that exist', () => {
    const router = readFileSync(join(src, 'main.js'), 'utf8');
    const links = [...roles.flatMap((r) => [r.cta, ...r.links]), ...tools, ...more];
    for (const { to } of links) expect(router, to).toContain(`path: '${to}'`);
    const art = [...roles.flatMap((r) => [r.art, ...r.links.map((l) => l.art)]), ...more.map((m) => m.art)];
    for (const name of art) expect(existsSync(join(src, `assets/illustrations/spot/${name}.svg`)), name).toBe(true);
  });

  it('switches roles by click and arrow keys', async () => {
    byText('[role=tab]', 'For developers').click();
    await nextTick();
    expect(byText('[role=tabpanel] h3', 'Build with the system')).toBeTruthy();

    byText('[role=tab]', 'For developers').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await nextTick();
    await nextTick();
    expect(byText('[role=tabpanel] h3', 'Research with the system')).toBeTruthy();
    expect(document.activeElement.textContent).toContain('For researchers');
    expect(document.querySelectorAll('[role=tab][tabindex="0"]')).toHaveLength(1);
  });

  it('keeps the button, its code and its measurements in step', async () => {
    byText('[role=radio]', 'Ghost').click();
    byText('[role=radio]', 'Small').click();
    byText('[role=switch]', 'Loading').click();
    await nextTick();
    const button = document.querySelector('.specimen .ui-button');
    expect(button.classList.contains('ui-button-ghost')).toBe(true);
    expect(button.classList.contains('ui-button-sm')).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(document.querySelector('.demo-pre').textContent).toBe('<Button\n  variant="ghost"\n  size="sm"\n  loading\n>\n  Get started\n</Button>');
    expect(document.querySelector('.specimen').textContent).toContain('32px');
  });

  it("draws UiButton's real sizes: update home-content.js if this fails", () => {
    const css = readFileSync(join(src, 'components/ui/UiButton.vue'), 'utf8');
    for (const { value, height, padding } of buttonSizes) {
      const rule = css.match(new RegExp(`\\.ui-button-${value} \\{([^}]*)\\}`))[1];
      expect(rule).toContain(`min-h-${height / 4} `);
      expect(rule).toContain(`px-${padding / 4} `);
    }
  });
});
