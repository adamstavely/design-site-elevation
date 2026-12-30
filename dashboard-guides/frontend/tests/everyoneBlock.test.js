// The app's Markdown guides use the same "Make it work for everyone" and "Anatomy of" parts as its Vue pages
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MarkdownViewer from '../src/components/MarkdownViewer.vue';
import { mountView } from './helpers/mountView.js';

if (!document.scrollingElement) Object.defineProperty(document, 'scrollingElement', { value: document.documentElement, configurable: true });

const DIR = resolve(__dirname, '../public/docs/data-viz');
const read = (name) => readFileSync(resolve(DIR, name), 'utf8');

let page;
afterEach(() => {
  page?.unmount();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const open = async (name) => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.stubGlobal('fetch', async (url) => ({ ok: url.endsWith('.md'), headers: { get: () => null }, text: async () => (url.endsWith('.md') ? read(name) : '<svg><title>Drawing</title></svg>') }));
  page = await mountView({ render: () => h(MarkdownViewer, { docPath: `/data-viz/${name.replace('.md', '')}` }) });
  await vi.waitFor(() => expect(document.querySelector('.everyone')).toBeTruthy());
};

describe.each(['charts.md', 'dashboard-patterns.md'])('%s', (name) => {
  it('has an "Anatomy of" section: a described picture, with a note for each number on it', async () => {
    await open(name);
    expect([...document.querySelectorAll('h2')].filter((el) => el.textContent.startsWith('Anatomy of a '))).toHaveLength(1);
    const figure = document.querySelector('.annotated figure');
    expect(figure.querySelector('figcaption').textContent.length).toBeGreaterThan(40);
    const pins = [...figure.querySelectorAll('.ui-number')].map((el) => el.textContent.trim());
    expect(pins.length).toBeGreaterThan(2);
    expect(document.querySelectorAll('.annotated .note-title')).toHaveLength(pins.length);
  });
});

describe.each(readdirSync(DIR).filter((name) => name.endsWith('.md')))('%s', (name) => {
  it('shows one "Make it work for everyone" section, built with the shared part', async () => {
    await open(name);

    const written = read(name).match(/^## Make it work for everyone\n\n::: everyone\n((?:- \{[\w-]+\} .+ \| .+\n)+):::$/m)[1].trim().split('\n');
    expect(written.length).toBeGreaterThanOrEqual(3);
    expect(written.length).toBeLessThanOrEqual(5);
    expect(document.querySelectorAll('.everyone-item')).toHaveLength(written.length);
    expect([...document.querySelectorAll('h2')].filter((el) => el.textContent === 'Make it work for everyone')).toHaveLength(1);
    expect([...document.querySelectorAll('.page-aside-link')].map((a) => a.textContent.trim())).toContain('Make it work for everyone');
    expect(document.body.textContent).not.toContain(':::');
  });

  it('has the blue hero, and ends with Sources and the gray Related box', async () => {
    await open(name);

    const h1s = document.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0].closest('.hero-panel').querySelector('.hero-panel-eyebrow').textContent).toBe('Data viz');

    const headings = [...document.querySelectorAll('.markdown-content h2')].map((el) => el.textContent).filter((title) => title !== 'Key points');
    expect(headings.at(-1)).toBe('Sources');
    // All the sourcing is there, not in a second block at the top
    expect(read(name)).not.toMatch(/^>.*source/im);
    expect([...document.querySelectorAll('.page-aside-link')].map((a) => a.textContent.trim())).toEqual(headings);

    const written = [...read(name).split('::: related aside\n')[1].matchAll(/^- \[(.+)\]\((.+)\)$/gm)].map(([, label, to]) => [label, to]);
    expect(written).toHaveLength(4);
    expect([...document.querySelectorAll('.page-aside-related a')].map((a) => [a.textContent, a.getAttribute('href')])).toEqual(written);
    expect(written.map(([, to]) => to)).not.toContain(`/data-viz/${name.replace('.md', '')}`);
  });
});
