#!/usr/bin/env node
/**
 * Captures each standalone board in artboards/html as a full-page PNG in
 * artboards/png, using the Google Chrome already installed on this machine.
 * Also reports any board whose content runs past the height set for it on
 * the canvas.
 *
 *   node scripts/capture-artboards.mjs             every board
 *   node scripts/capture-artboards.mjs Home        only the boards you name
 *
 * Boards with a dark mode switch are captured in both themes. Animations show
 * their final frame.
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
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const only = process.argv.slice(2);
for (const file of readdirSync(html).filter((f) => f.endsWith('.html') && (!only.length || only.includes(f.replace('.html', ''))))) {
  await page.goto(pathToFileURL(path.join(html, file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const set = canvas.boards[file.replace('.html', '.dc.html')]?.h;
  await page.screenshot({ path: path.join(png, file.replace('.html', '.png')), fullPage: true, animations: 'disabled' });
  const dark = page.locator('[aria-label="Switch between light and dark"]');
  if (await dark.count()) {
    await dark.click();
    await page.mouse.move(0, 0);
    await page.screenshot({ path: path.join(png, file.replace('.html', '-dark.png')), fullPage: true, animations: 'disabled' });
  }
  console.log(`${file.padEnd(18)} content ${height}px, board ${set}px${set && height > set + 8 ? '  ← runs past its board' : ''}`);
}
await browser.close();
