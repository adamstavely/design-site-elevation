#!/usr/bin/env node
/**
 * Builds animation/hero-compass.html: the homepage hero animation in one file
 * that opens in any browser, with its key moments below. The code and styles
 * come straight from the component, so the demo can't drift from it.
 *
 *   node scripts/build-hero-demo.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../app/frontend/src/components/home/${file}`, import.meta.url), 'utf8');
const code = read('hero-compass.js').replace(/^export /gm, '');
const css = read('HeroCompass.vue').match(/<style>([\s\S]*?)<\/style>/)[1].trim();

const MOMENTS = [[0, 'Blank'], [0.62, 'Tokens'], [2.4, 'The whole kit'], [3.25, 'Lining up'], [4.5, 'A finished screen'], [5.35, 'Changing shape'], [7.4, 'The compass']];

writeFileSync(new URL('../animation/hero-compass.html', import.meta.url), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Homepage hero animation</title>
<!-- Built by scripts/build-hero-demo.mjs. Edit the component, not this file. -->
<style>
:root { color-scheme: light; }
:root.dark { color-scheme: dark; }
body { margin: 0; font-family: Inter, system-ui, sans-serif; background: light-dark(#f2f6fd, #1a2233); color: light-dark(#0a0a0a, #f7f7f8); }
main { max-width: 1100px; margin: 0 auto; padding: 24px; }
header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
h1 { margin: 0; font-size: 20px; }
main > .hero-compass { margin: 16px auto 40px; }
ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; text-align: center; font-size: 13px; }
li .hero-compass { box-sizing: border-box; margin-bottom: 8px; padding: 10px; border: 1px solid light-dark(#c9daf5, #2c3d5e); border-radius: 12px; }
${css}
</style>
</head>
<body>
<main>
<header><h1>Homepage hero animation</h1><button class="hc-button" type="button" id="theme">View in dark</button></header>
<div class="hero-compass"><div class="hc-picture" id="picture"></div><button class="hc-button" type="button" id="toggle">Skip</button></div>
<ol>${MOMENTS.map(([t, label]) => `<li><div class="hero-compass"><div class="hc-picture" data-at="${t}"></div></div>${label}</li>`).join('')}</ol>
</main>
<script type="module">
${code}
/* ---------- this page ---------- */
const $ = (id) => document.getElementById(id);
const show = createHeroCompass($('picture'));
let player = null;
function play() {
  $('toggle').textContent = 'Skip';
  player = playHeroCompass(show, () => { player = null; $('toggle').textContent = 'Replay'; });
}
$('toggle').onclick = () => (player ? player.skip() : play());
$('theme').onclick = () => { $('theme').textContent = document.documentElement.classList.toggle('dark') ? 'View in light' : 'View in dark'; };
document.querySelectorAll('[data-at]').forEach((el) => createHeroCompass(el)(Number(el.dataset.at)));
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(DURATION); $('toggle').textContent = 'Replay'; } else play();
</script>
</body>
</html>
`);
console.log('animation/hero-compass.html');
