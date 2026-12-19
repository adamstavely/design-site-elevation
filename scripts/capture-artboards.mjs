#!/usr/bin/env node
/**
 * Captures each standalone board in artboards/html as a full-page PNG in
 * artboards/png, using the Google Chrome already installed on this machine.
 * Also reports any board whose content runs past the height set for it on
 * the canvas.
 *
 *   node scripts/capture-artboards.mjs
 */
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = path.join(root, 'artboards/html');
const png = path.join(root, 'artboards/png');
mkdirSync(png, { recursive: true });
const canvas = JSON.parse(readFileSync(path.join(root, 'artboards/source/canvas.json'), 'utf8'));

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
for (const file of readdirSync(html).filter((f) => f.endsWith('.html'))) {
  await page.goto(pathToFileURL(path.join(html, file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const set = canvas.boards[file.replace('.html', '.dc.html')]?.h;
  await page.screenshot({ path: path.join(png, file.replace('.html', '.png')), fullPage: true, animations: 'disabled' });
  console.log(`${file.padEnd(18)} content ${height}px, board ${set}px${set && height > set + 8 ? '  ← runs past its board' : ''}`);
}
await browser.close();
