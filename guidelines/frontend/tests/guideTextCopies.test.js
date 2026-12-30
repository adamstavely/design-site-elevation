// The app's own text copies of the newer guides: same blocks as the guidance site, and every source cited
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MarkdownViewer from '../src/components/MarkdownViewer.vue';
import { mountView } from './helpers/mountView.js';

if (!document.scrollingElement) Object.defineProperty(document, 'scrollingElement', { value: document.documentElement, configurable: true });

const DIR = resolve(__dirname, '../public/docs');
const FILES = ['guidelines', 'ai', 'patterns']
  .filter((folder) => existsSync(resolve(DIR, folder)))
  .flatMap((folder) => readdirSync(resolve(DIR, folder)).map((name) => `${folder}/${name}`))
  .filter((name) => name.endsWith('.md') && readFileSync(resolve(DIR, name), 'utf8').includes('::: key-points'));
const HEROES = { 'guidelines/privacy.md': '/privacy', 'ai/ai-safety-quality.md': '/ai/ai-safety-quality' };

let page;
afterEach(() => {
  page?.unmount();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe.each(FILES)('%s', (name) => {
  it('shows every block, tick and citation, and ends with Sources', async () => {
    const text = readFileSync(resolve(DIR, name), 'utf8');
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('fetch', async (url) => ({ ok: url.endsWith('.md'), headers: { get: () => null }, text: async () => (url.endsWith('.md') ? text : '<svg><title>Drawing</title></svg>') }));
    page = await mountView({ render: () => h(MarkdownViewer, { docPath: HEROES[name] ?? `/${name.replace('.md', '')}` }) });
    await vi.waitFor(() => expect(document.querySelector('.everyone')).toBeTruthy());
    await nextTick();

    const shown = document.querySelector('.md-viewer').textContent;
    expect(shown).not.toContain(':::');
    expect(shown).not.toMatch(/\[\^|\{x\}/);
    expect(document.querySelectorAll('.ship input[type="checkbox"]')).toHaveLength(text.match(/^- \[ \] /gm).length);
    const sources = text.match(/^\[\^[\w-]+\]:/gm).length;
    expect(document.querySelectorAll('[id^="source-"]')).toHaveLength(sources);
    for (let n = 1; n <= sources; n += 1) expect(document.querySelector(`a[href="#source-${n}"]`), `source ${n} is cited`).toBeTruthy();
    if (HEROES[name]) expect(document.querySelectorAll('h1')).toHaveLength(1);
  });
});
