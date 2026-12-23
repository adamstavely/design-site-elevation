#!/usr/bin/env node
/**
 * Turns the design canvas boards (artboards/source/*.dc.html) into plain,
 * standalone HTML files (artboards/html/*.html) that open in any browser.
 *
 * The boards use the canvas's small template format: {{holes}}, <sc-for> loops
 * and a `Component` class whose renderVals() supplies the values. This script
 * runs renderVals() once with the default state and fills the template, so the
 * output is a static snapshot of each board (interactive bits show their
 * starting state).
 *
 * A board that runs code when it opens (it has a componentDidMount, like the
 * homepage and its hero animation) is kept live instead: scripts/live-board.js
 * goes into the page and runs the board's own class.
 *
 *   node scripts/render-artboards.mjs
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'artboards/source');
const out = path.join(root, 'artboards/html');
mkdirSync(out, { recursive: true });

const canvas = JSON.parse(readFileSync(path.join(src, 'canvas.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const live = readFileSync(path.join(root, 'scripts/live-board.js'), 'utf8');

const lookup = (expr, scope) =>
  expr.trim().split('.').reduce((v, k) => (v == null ? undefined : v[k]), scope);

function values(html) {
  const script = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  if (!script) return {};
  class DCLogic {
    constructor() { this.state = {}; this.props = {}; }
    setState() {}
  }
  // eslint-disable-next-line no-new-func
  const Component = new Function('DCLogic', `${script}; return Component;`)(DCLogic);
  return new Component().renderVals();
}

function fill(tpl, scope) {
  // Loops first, innermost-safe because the boards never nest them
  tpl = tpl.replace(/<sc-for\s+list="\{\{([^}]+)\}\}"\s+as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (_, list, as, body) =>
    (lookup(list, scope) || []).map((item) => fill(body, { ...scope, [as]: item })).join(''));
  // Attributes: true → bare attribute, false/function/missing → dropped
  tpl = tpl.replace(/\s([A-Za-z-]+)="\{\{([^}]+)\}\}"/g, (_, name, expr) => {
    const v = lookup(expr, scope);
    if (v === true) return ` ${name.toLowerCase()}`;
    if (v === false || v == null || typeof v === 'function') return '';
    return ` ${name}="${esc(v)}"`;
  });
  // Holes inside attribute values (style="… {{x}} …") and text
  return tpl.replace(/\{\{([^}]+)\}\}/g, (_, expr) => {
    const v = lookup(expr, scope);
    return v == null ? '' : esc(v);
  });
}

for (const file of readdirSync(src).filter((f) => f.endsWith('.dc.html'))) {
  const html = readFileSync(path.join(src, file), 'utf8');
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? file;
  const helmet = html.match(/<helmet>([\s\S]*?)<\/helmet>/)?.[1] ?? '';
  const body = html.match(/<x-dc>([\s\S]*?)<\/x-dc>/)?.[1].replace(/<helmet>[\s\S]*?<\/helmet>/, '') ?? '';
  const board = canvas.boards[file] ?? {};
  const code = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '';
  const isLive = code.includes('componentDidMount');
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${isLive ? 'device-width' : board.w ?? 1440}">
<title>${title}</title>
${helmet.trim()}
<style>html,body{margin:0}${isLive ? '' : `body>div:first-child{width:${board.w ?? 1440}px}`}</style>
</head>
<body>
${isLive ? `${body.trim()}\n<script>\n${live}\n${code.trim()}\nrunBoard(Component);\n</script>` : fill(body, values(html)).trim()}
</body>
</html>
`;
  const name = file.replace('.dc.html', '.html');
  writeFileSync(path.join(out, name), page);
  console.log(`artboards/html/${name}  ${board.title ?? ''}`);
}
