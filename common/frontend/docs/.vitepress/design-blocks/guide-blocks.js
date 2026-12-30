/**
 * Blocks for guideline pages: labelled screens, pickers, cards, scales and
 * terminal examples. blocks.js explains the shape of a block and the helper `h`.
 *
 * Nothing here writes a style attribute. A size that comes from the page (a
 * bar's length, a corner's radius) is drawn as SVG geometry, and colors are
 * token names that the browser resolves.
 */
import { esc, listItems, siteLink, tokenVar } from './util.js';

const icon = (name, cls = '') => `<AppIcon name="${esc(name)}" class="md-app-icon${cls ? ` ${cls}` : ''}" />`;

/** "### Title {icon}" sections → [{ title, icon, body }]. A label can follow the icon: "### Title {icon} | Label" */
export function sections(body) {
  return body.split(/^###\s+/m).slice(1).map((part) => {
    const [first, ...rest] = part.split('\n');
    const m = first.match(/^(.*?)\s*\{([\w-]+)\}\s*(\|.*)?$/);
    return { title: (m ? `${m[1]} ${m[3] ?? ''}` : first).trim(), icon: m?.[2] ?? '', body: rest.join('\n').trim() };
  });
}
/** "a | b | c" list items or lines → [['a', 'b', 'c']] */
const cells = (row) => row.split('|').map((c) => c.trim());
const rowsOf = (body) => body.split('\n').filter((l) => l.trim()).map(cells);

/** "[Title](href) {spot}: description" */
export function pageItem(text) {
  const m = text.match(/^\[([^\]]+)\]\(([^)\s]+)\)\s*(?:\{([\w/-]+)\})?\s*(?::\s*(.*))?$/);
  return m ? { title: m[1], href: m[2], spot: m[3] ?? '', description: m[4] ?? '' } : null;
}

/** "pass Text" or "fail Text": a check or a cross, and the words */
export const verdict = (value, inlineHtml = esc) => {
  const [, kind, text] = value.match(/^(pass|fail)\b\s*(.*)$/) ?? [];
  if (!kind) return '';
  return `<span class="md-verdict md-verdict--${kind}">${icon(kind === 'pass' ? 'check' : 'x')}<span>${inlineHtml(text || (kind === 'pass' ? 'Pass' : 'Fail'))}</span></span>`;
};
const KEY_NAMES = { '↑': 'Up arrow', '↓': 'Down arrow', '←': 'Left arrow', '→': 'Right arrow', '/': 'Slash', '?': 'Question mark' };
export const keyCap = (k) => `<kbd class="md-kbd">${KEY_NAMES[k] ? `<span aria-hidden="true">${k}</span><span class="md-sr-only">${KEY_NAMES[k]}</span>` : esc(k)}</kbd>`;
/** "Insert Space then H" → keys, with the small words between them as text. Caps Lock, Num Pad + and the like are one key */
const KEY = /Caps Lock|Num Pad \S+|Page (?:Up|Down)|\S+/g;
const keyCaps = (text) => (text.match(KEY) ?? []).map((k) => (/^(then|to|or)$/.test(k) ? `<span class="md-keyword">${k}</span>` : keyCap(k))).join(' ');
/** A section that starts with a picture (<ACard />) → [picture, the rest] */
const pictureFirst = (body) => body.match(/^(<[A-Z]\w*[^\n]*\/>)\s*([\s\S]*)$/)?.slice(1) ?? ['', body];
const quiet = (text) => `<span class="md-sr-only">${text}</span>`;

const pin = (n) => `<span class="md-pin" aria-hidden="true">${n}</span>`;

/** A color in both themes: a split chip, and values the browser fills in */
const colorPair = (token) =>
  `<span class="md-pair" data-md-color="${esc(tokenVar(token))}"><span class="md-pair__values"><span><span class="md-sr-only">Light: </span><span data-value-light></span></span><span><span class="md-sr-only">Dark: </span><span data-value-dark></span></span></span><span class="md-token__split" aria-hidden="true"><span data-scheme="light"></span><span data-scheme="dark"></span></span></span>`;
const colorValue = (token) => `<span data-md-color="${esc(tokenVar(token))}"><span class="md-swatch__chip md-sr-only" aria-hidden="true"></span><span data-value></span></span>`;

const level = (v) => (v >= 70 ? 'Strong' : v >= 40 ? 'Moderate' : 'Light');
const meter = (name, value) =>
  `<div class="md-level"><p><strong>${esc(name)}</strong><span>${level(value)}</span></p><svg viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="md-level__track" width="100" height="4" /><rect class="md-level__fill" width="${value}" height="4" /></svg></div>`;

/** Tabs whose panels are ready in the page; enhance.js switches them */
function tabs({ label, items, vertical, checks, h }) {
  const id = h.uid('md-tabs');
  const first = Math.max(items.findIndex((it) => it.open), 0);
  const list = items
    .map((it, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === first}" tabindex="${i === first ? 0 : -1}">${it.icon ? icon(it.icon) : ''}<span>${esc(it.title)}</span></button>`)
    .join('');
  const panels = items.map((it, i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" tabindex="0"${i === first ? '' : ' hidden'}>${it.html}</div>`).join('\n');
  return `<div class="md-block md-tabs${vertical ? ' md-tabs--side' : ''}${checks ? ' md-tabs--checks' : ''}" data-md-tabs><div role="tablist" aria-label="${esc(label)}"${vertical ? ' aria-orientation="vertical"' : ''}>${list}</div><div class="md-tabs__panels">${panels}</div></div>`;
}

/** Numbered rows: "1. Title {token}: text". Bulleted rows that start with a size ("- 8px: text") show it as a bar instead */
const numberedNotes = (body, h) =>
  listItems(body)
    .map((t, i) => {
      const m = t.match(/^([^:{]+?)\s*(?:\{([\w-]+)\})?\s*:\s+(.*)$/);
      const [title, token, text] = m ? [m[1], m[2], m[3]] : [t, '', ''];
      const px = /^\s*-/.test(body) && title.match(/^(\d+)px$/)?.[1];
      const mark = px ? `<svg class="md-notes__bar" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="${px}" height="24" rx="2" /></svg>` : pin(i + 1);
      return `<li>${mark}<div class="md-notes__text"><strong>${h.inline(title)}</strong>${text ? `<span>${h.inline(text)}</span>` : ''}</div>${token ? colorPair(token) : ''}</li>`;
    })
    .join('');

/** "success: Nothing changes" → a badge in that color, with the words. '' if there's no tone */
const TONES = { neutral: 'neutral', success: 'success', accent: 'accent', warning: 'warning', danger: 'danger' };
const tonedBadge = (value, before = '') => {
  const [, tone, text] = value.match(/^(\w+):\s*(.+)$/) ?? [];
  return TONES[tone] ? `<span class="md-badge md-badge--${tone}">${before}${esc(text)}</span>` : '';
};
/** "{eye} Preview | text" → ['eye', 'Preview | text'] */
const iconFirst = (text) => text.match(/^\{([\w-]+)\}\s*(.*)$/)?.slice(1) ?? ['', text];

/** "- text" with a check, and "- {x} text" with a cross, as in the lists of when to use something */
const checkList = (items, h) =>
  `<ul class="md-checks">${items.map(iconFirst).map(([mark, text]) => `<li class="md-checks__${mark === 'x' ? 'no' : 'yes'}">${icon(mark || 'check')}<span>${mark === 'x' ? quiet('No: ') : ''}${h.inline(text)}</span></li>`).join('')}</ul>`;

const STATUS_ICONS = { success: 'circle-check', warning: 'triangle-alert', danger: 'circle-x', info: 'info' };

export function guideContainers(options) {
  const blocks = {
    /** The accessibility section every page of guidance has, under "## Make it work for everyone": rows that always look the same and have the same name */
    everyone: (args, body, h) => blocks.rows('Make it work for everyone', body, h),

    /** A picture (a component or a ```terminal) with numbered pins, and what each pin means */
    annotated(args, body, h) {
      const side = /^side\b/.test(args);
      const label = args.replace(/^side\b\s*/, '');
      const at = body.search(/^(?:\d+[.)]|- \d+px:)\s/m);
      const list = body[at] === '-' ? 'ul' : 'ol';
      const stage = at < 0 ? body : body.slice(0, at);
      return `<section class="md-block md-annotated${side ? ' md-annotated--side' : ''}" aria-label="${esc(label || 'Labelled example')}"><div class="md-annotated__stage">${h.block(stage.trim())}</div><${list} class="md-notes">${at < 0 ? '' : numberedNotes(body.slice(at), h)}</${list}></section>`;
    },

    /** "### Title | open" is the tab to start on. "::: tabs checks Name" puts a check before each list item, and makes the picture as wide as the words */
    tabs(args, body, h) {
      const checks = /^checks\b/.test(args);
      const words = (text) => {
        const [, before = '', list = '', after = ''] = (checks && text.match(/^([\s\S]*?)((?:^[-*] .+(?:\n|$))+)([\s\S]*)$/m)) || [];
        return list ? `${before.trim() ? h.block(before.trim()) : ''}${checkList(listItems(list), h)}${after.trim() ? h.block(after.trim()) : ''}` : h.block(text);
      };
      return tabs({
        label: args.replace(/^checks\b\s*/, '') || 'Views',
        checks,
        h,
        items: sections(body).map((section) => {
          const [name, mark] = cells(section.title);
          const s = { ...section, title: name, open: mark === 'open' };
          if (/^\d+[.)]\s/.test(s.body)) return { ...s, html: `<ol class="md-notes">${numberedNotes(s.body, h)}</ol>` };
          // A picture first goes beside the text, and a line of bold text after it is the heading
          const [picture, text] = pictureFirst(s.body);
          if (!picture) return { ...s, html: h.block(s.body) };
          const [, title = '', rest = text] = text.match(/^\*\*([^*\n]+)\*\*\n+([\s\S]*)$/) ?? [];
          return { ...s, html: `<div class="md-tabs__split">${picture}<div>${title ? `<h3>${h.inline(title)}</h3>` : ''}${words(rest)}</div></div>` };
        }),
      });
    },

    /** Moments, each with an example message, how strongly to use each tone, and where it appears */
    'tone-picker': (args, body, h) =>
      tabs({
        label: args || 'Moments',
        vertical: true,
        h,
        items: sections(body).map((s) => {
          const text = [];
          const quote = [];
          const facts = [];
          for (const line of s.body.split('\n')) {
            if (/^>/.test(line)) quote.push(line.replace(/^>\s?/, ''));
            else if (/^[-*]\s/.test(line)) facts.push(line.replace(/^[-*]\s+/, '').split(/:\s*/));
            else if (line.trim()) text.push(line);
          }
          const isLevel = ([, v]) => /^\d+$/.test(v ?? '');
          const chips = facts.filter((f) => !isLevel(f)).map(([name, v = '']) => `<div class="md-moment__where"><p>${esc(name)}</p><ul>${v.split(/\s*,\s*/).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`);
          return {
            ...s,
            html: `<h3 class="md-moment__title">${esc(s.title)}</h3><p class="md-moment__text">${h.inline(text.join(' '))}</p><figure class="md-moment__example"><blockquote>${h.inline(quote.join(' '))}</blockquote><figcaption>Example</figcaption></figure><div class="md-moment__levels">${facts.filter(isLevel).map(([n, v]) => meter(n, Number(v))).join('')}</div>${chips.join('')}`,
          };
        }),
      }),

    /**
     * Cards from "### Title {icon}" sections. "::: cards 3" sets the columns; "::: cards art" gives the icon a picture area,
     * and "::: cards tiles" puts it on a tile above the title.
     * A section that starts with a picture (<ACard />) shows it at the top. "### Title | Both" adds a label above the
     * title ("| *Real text*" in blue), and "### Title | pass" or "| fail" a verdict beside it.
     *
     * "::: cards 2 heads" puts the icon beside the title, with "### Title {icon} | success: Text" as a badge at the end and lines
     * between list items. A picture first goes under the title. "::: cards 2 beside" puts the icon, or the card's number, to the left of the title and text.
     * There, text after a line of --- goes across the bottom of the card, and an arrow in it is drawn as an icon.
     * "::: cards 3 badges" makes the title itself the badge: "### Remember {check} | success".
     * Add "checks" for a check before each list item, "fit" for pictures as tall as what's in them, and "wide" to give an odd
     * last card the whole row. "figures" makes a first line of bold text a large number.
     */
    cards(args, body, h) {
      const art = /\bart\b/.test(args);
      const tiles = /\btiles\b/.test(args);
      const layout = args.match(/\b(heads|beside|badges)\b/)?.[1] ?? '';
      const cols = args.match(/[2-4]/)?.[0] ?? '2';
      const all = sections(body);
      const numbered = layout === 'beside' && all.every((s) => !s.icon);
      const items = all
        .map((s, i) => {
          const [title, note = ''] = cells(s.title);
          const [picture, text] = pictureFirst(s.body);
          const strong = /^\*.*\*$/.test(note);
          const mark = verdict(note, h.inline) || tonedBadge(note);
          const top = picture ? `<div class="md-card__picture">${picture}</div>` : art && s.icon ? `<div class="md-card__art"><span>${icon(s.icon)}</span></div>` : '';
          const tileOf = s.icon ? `<span class="md-tile">${icon(s.icon)}</span>` : '';
          const words = () => {
            if (!/\bchecks\b/.test(args)) return h.block(text);
            const at = text.search(/^[-*]\s/m);
            return `${at > 0 ? h.block(text.slice(0, at).trim()) : ''}${checkList(listItems(text.slice(Math.max(at, 0))), h)}`;
          };
          const card = (inner) => `<li class="md-card">${layout === 'heads' ? '' : top}<div class="md-card__body">${inner}</div></li>`;
          if (layout === 'heads') return card(`<div class="md-card__head">${tileOf}<h3>${h.inline(title)}</h3>${mark}</div>${picture}${words()}`);
          if (layout === 'beside') {
            const [words, foot] = text.split(/^---$/m);
            const arrows = (html) => html.replace(/ → /g, ` ${icon('arrow-right')} `);
            return card(`${tileOf || pin(i + 1)}<div class="md-card__text"><h3>${h.inline(title)}</h3>${h.block(words.trim())}</div>${foot ? `<p class="md-card__foot">${arrows(h.inline(foot.trim()))}</p>` : ''}`);
          }
          if (layout === 'badges') return card(`<h3><span class="md-badge md-badge--${TONES[note] ?? 'neutral'}">${s.icon ? icon(s.icon) : ''}${esc(title)}</span></h3>${h.block(text)}`);
          const label = note && !mark ? `<p class="md-card__label"><span class="md-badge md-badge--${strong ? 'accent' : 'neutral'}">${esc(strong ? note.slice(1, -1) : note)}</span></p>` : '';
          return card(`${label}${tiles ? tileOf : ''}<h3>${!art && !tiles && s.icon ? icon(s.icon) : ''}${h.inline(title)}${mark}</h3>${h.block(text)}`);
        })
        .join('');
      const tag = numbered ? 'ol' : 'ul';
      return `<${tag} class="md-block md-cards md-cards--${cols}${layout ? ` md-cards--${layout}` : ''}${['plain', 'fit', 'wide', 'figures'].filter((name) => new RegExp(`\\b${name}\\b`).test(args)).map((name) => ` md-cards--${name}`).join('')}">${items}</${tag}>`;
    },

    /**
     * Numbered rows: "1. Title | text", then a label ("| Card sort") or answers ("| Yes: go to 2 | No: it’s safe").
     * Bulleted rows start with an icon instead, and the last part is plain text: "- {eye} Preview | text | When to use it"
     */
    rows(args, body, h) {
      const name = args ? ` aria-label="${esc(args)}"` : '';
      if (/^\s*-/.test(body)) {
        const rows = listItems(body).map(iconFirst).map(([mark, rest]) => {
          const [title, text = '', use = ''] = cells(rest);
          return `<li><span class="md-tile">${icon(mark)}</span><div class="md-rows__text"><strong>${h.inline(title)}</strong><span>${h.inline(text)}</span></div>${use ? `<p class="md-rows__use">${h.inline(use)}</p>` : ''}</li>`;
        });
        return `<ul class="md-block md-rows md-rows--icons"${name}>${rows.join('')}</ul>`;
      }
      return `<ol class="md-block md-rows"${name}>${listItems(body)
        .map(cells)
        .map(([title, text = '', ...ends], i) => {
          const answers = ends.filter((e) => /^(Yes|No):/.test(e)).map((e) => `<p>${h.inline(e.replace(/^(Yes|No):/, '**$1:**'))}</p>`);
          const labels = ends.filter((e) => e && !/^(Yes|No):/.test(e)).map((e) => `<span class="md-badge md-badge--accent">${esc(e)}</span>`);
          return `<li>${pin(i + 1)}<div class="md-rows__text"><strong>${h.inline(title)}</strong><span>${h.inline(text)}</span></div>${answers.length ? `<div class="md-rows__answers">${answers.join('')}</div>` : labels.join('')}</li>`;
        })
        .join('')}</ol>`;
    },

    /** Questions to ask in order, with both answers side by side: "1. Can it be put back? | Yes: use Undo | No: go on" */
    questions: (args, body, h) =>
      `<ol class="md-block md-rows md-rows--questions"${args ? ` aria-label="${esc(args)}"` : ''}>${listItems(body)
        .map(cells)
        .map(([question, ...answers], i) => `<li>${pin(i + 1)}<strong>${h.inline(question)}</strong>${answers.map((answer) => `<p>${h.inline(answer)}</p>`).join('')}</li>`)
        .join('')}</ol>`,

    /** "- {bell} A blinking alert | A color, an icon and a sentence": what to stop, and what to do instead. "::: swaps cards" for a grid,
     * and "::: swaps words" for wording: "- Ask me anything! | Ask about a permit" under Instead of and Write ("::: swaps words Say" renames Write).
     * With three parts, the middle one says why: "- Invalid date | It doesn’t say what’s wrong | Pick a date after today" */
    swaps(args, body, h) {
      if (/^words\b/.test(args)) {
        const better = args.replace(/^words\s*/, '') || 'Write';
        const lines = listItems(body).map(cells);
        const why = lines.some((line) => line.length > 2);
        const rows = lines.map(([from, ...rest]) => [from, rest.at(-1) ?? '', rest.length > 1 ? rest[0] : '']).map(([from, to, reason]) => `<tr><td>${icon('x')}<span>${h.inline(from)}</span></td>${why ? `<td>${h.inline(reason)}</td>` : ''}<td>${icon('check')}<span>${h.inline(to)}</span></td></tr>`);
        return `<table class="md-block md-wording${why ? ' md-wording--why' : ''}"><thead><tr><th scope="col">Instead of</th>${why ? '<th scope="col">Why</th>' : ''}<th scope="col">${esc(better)}</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
      }
      const grid = /\bcards\b/.test(args);
      return `<ul class="md-block md-swaps${grid ? ' md-swaps--cards' : ''}">${listItems(body)
        .map((t) => {
          const [, name = 'arrow-right', rest] = t.match(/^\{([\w-]+)\}\s*(.*)$/) ?? [null, undefined, t];
          const [from, to = ''] = cells(rest);
          const tile = `<span class="md-swaps__icon">${icon(name)}</span>`;
          return `<li>${grid ? tile : ''}<span class="md-swaps__from">${grid ? '' : icon('x')}<span>${quiet('Instead of: ')}${h.inline(from)}</span></span><span class="md-swaps__to">${icon('arrow-right')}${grid ? '' : tile}<span>${quiet('Use: ')}${h.inline(to)}</span></span></li>`;
        })
        .join('')}</ul>`;
    },

    /** A walk through a task by keyboard: "1. Tab | Get to the title field | Type: Site visit 12" */
    'key-steps': (args, body, h) =>
      `<ol class="md-block md-keysteps"${args ? ` aria-label="${esc(args)}"` : ''}>${listItems(body)
        .map(cells)
        .map(([key, what, result = ''], i) => `<li>${pin(i + 1)}<span class="md-keysteps__key">${keyCap(key)}</span><strong>${h.inline(what)}</strong><span>${h.inline(result)}</span></li>`)
        .join('')}</ol>`,

    /** Things sorted into groups: "::: groups By task | pass People find it by what they need", then "- Take a trip: Request travel, Daily rates" */
    groups(args, body, h) {
      const [title, note = ''] = cells(args);
      const lists = listItems(body)
        .map((t) => t.match(/^([^:]+):\s*(.*)$/) ?? [t, t, ''])
        .map(([, name, items]) => `<li><p>${icon('folder')}<strong>${esc(name)}</strong></p><ul>${items.split(/\s*,\s*/).map((x) => `<li>${h.inline(x)}</li>`).join('')}</ul></li>`)
        .join('');
      return `<section class="md-block md-groups${/^pass\b/.test(note) ? ' md-groups--pass' : ''}" aria-label="${esc(title)}"><div class="md-groups__head"><h3>${esc(title)}</h3>${verdict(note, h.inline)}</div><ul class="md-groups__list">${lists}</ul></section>`;
    },

    /** Names and what each one means: "- Name them | “Decided by the permits office”" */
    facts: (args, body, h) =>
      `<dl class="md-block md-facts">${listItems(body).map(cells).map(([name, text = '']) => `<div><dt>${h.inline(name)}</dt><dd>${h.inline(text)}</dd></div>`).join('')}</dl>`,

    /** What people believe, what's true, and how to close the gap: "- It looked that up | It wrote something likely | Show a source" */
    beliefs: (args, body, h) =>
      `<ul class="md-block md-beliefs">${listItems(body)
        .map(cells)
        .map(([think, really, fix]) => `<li><p><span>People think</span><strong>“${h.inline(think)}”</strong></p>${icon('arrow-right')}<p><span>Really</span><strong>${h.inline(really)}</strong></p><p class="md-beliefs__fix">${icon('wrench')}<span><strong>Close the gap:</strong> ${h.inline(fix)}</span></p></li>`)
        .join('')}</ul>`,

    /** Steps from left to right: "1. {inbox} It’s sorted | By problem". A bulleted list is parts that talk to each other: "- {user} A person | Asks and decides". Steps with no icons are numbered pins on the grid, and "1. *After ten* | Say how far" marks one */
    flow(args, body, h) {
      const parts = /^\s*-/.test(body);
      const list = listItems(body).map(iconFirst);
      const pins = !parts && list.every(([mark]) => !mark);
      const items = list.map(([mark, rest], i) => {
        const [name, text = ''] = cells(rest);
        const star = name.match(/^\*([^*]+)\*$/);
        const title = star ? star[1] : name;
        const top = pins ? pin(i + 1) : `<span class="md-tile">${icon(mark)}</span>${parts ? '' : `<span class="md-flow__num" aria-hidden="true">${i + 1}</span>`}`;
        return `<li${star ? ' class="md-flow__star"' : ''}><p class="md-flow__top">${top}</p><strong>${h.inline(title)}</strong><span>${h.inline(text)}</span>${parts && i ? icon('arrow-left-right', 'md-flow__arrow') : ''}</li>`;
      });
      const tag = parts ? 'ul' : 'ol';
      return `<${tag} class="md-block md-flow${parts ? ' md-flow--parts' : pins ? ' md-flow--pins' : ''}"${args ? ` aria-label="${esc(args)}"` : ''}>${items.join('')}</${tag}>`;
    },

    /** From a little to a lot: "### A glance | Always there | Everyone" (when, who), a picture, then a line of text */
    depths: (args, body, h) =>
      `<ol class="md-block md-depths">${sections(body)
        .map((s, i) => {
          const [title, when = '', who = ''] = cells(s.title);
          const [picture, text] = pictureFirst(s.body);
          return `<li><div class="md-depths__text"><div class="md-depths__head">${pin(i + 1)}<h3>${h.inline(title)}</h3>${when ? `<span class="md-badge md-badge--accent">${esc(when)}</span>` : ''}</div>${h.block(text)}${who ? `<p class="md-depths__who">${icon('user')}<span>${quiet('For: ')}${esc(who)}</span></p>` : ''}</div>${picture}</li>`;
        })
        .join('')}</ol>`,

    /** Short points in a box: "- a point" */
    points(args, body, h) {
      return `<ul class="md-block md-points">${listItems(body).map((item) => `<li>${h.inline(item)}</li>`).join('')}</ul>`;
    },

    /**
     * A picture beside when to use it: the picture, then lines of text, then "- when to use it" and "- {x} when not to".
     * A line of bold text is a small heading over the list.
     */
    beside(args, body, h) {
      const [picture, rest] = pictureFirst(body.trim());
      const at = rest.search(/^[-*]\s/m);
      const text = at < 0 ? rest : rest.slice(0, at);
      return `<div class="md-block md-beside">${picture}<div class="md-beside__text">${h.block(text.trim())}${at < 0 ? '' : checkList(listItems(rest.slice(at)), h)}</div></div>`;
    },

    /**
     * One thing followed from start to end: "### A note" sections, each with a picture of it at that point (<ExampleCard … />) and a line of text.
     * "### 10s | They drift off" shows that time in place of the step's number. "::: story when The clock" is for times
     * that are words ("### They leave | Keep it for them").
     * "::: story grid" puts each picture on the blueprint grid. "::: story times" is for lengths of time, with what people
     * feel, what to do and a small picture in columns ("### 1 second | They notice").
     */
    story(args, body, h) {
      const [, kind = '', label] = args.match(/^(when|grid|times)?\b\s*(.*)$/) ?? [null, '', args];
      return `<ol class="md-block md-story${kind ? ` md-story--${kind}` : ''}"${label ? ` aria-label="${esc(label)}"` : ''}>${sections(body)
        .map((s, i) => {
          const [picture, text] = pictureFirst(s.body);
          const [title, name] = cells(s.title);
          return `<li>${name ? `<p class="md-story__time">${esc(title)}</p>` : pin(i + 1)}<div class="md-story__text"><h3>${h.inline(name ?? title)}</h3>${h.block(text)}</div>${picture}</li>`;
        })
        .join('')}</ol>`;
    },

    /**
     * Keyboard commands to search, in groups: "::: commands Find a command | Desktop | Laptop", then "### Read" and
     * "- Read the title | Insert T | Caps Lock T". The last column can be left out when both layouts use the same keys.
     * enhance.js does the searching and switches the layout. With scripts off, every command shows, with the first layout's keys.
     */
    commands(args, body, h) {
      const [find = 'Find a command', ...layouts] = cells(args);
      const id = h.uid('md-commands');
      const pick = layouts.map((name, i) => `<label><input type="radio" name="${id}" value="${i}"${i ? '' : ' checked'}><span>${esc(name)}</span></label>`).join('');
      const row = ([name, ...keys]) => `<li><span>${h.inline(name)}</span>${(layouts.length ? layouts : ['']).map((_, i) => `<span class="md-commands__keys" data-layout="${i}"${i ? ' hidden' : ''}>${keyCaps(keys[i] ?? keys[0] ?? '')}</span>`).join('')}</li>`;
      const groups = sections(body).map((s) => `<section class="md-commands__group" aria-label="${esc(s.title)}"><h3>${h.inline(s.title)}</h3><ul>${listItems(s.body).map(cells).map(row).join('')}</ul></section>`).join('');
      return `<div class="md-block md-commands" data-md-commands><div class="md-commands__find"><label class="md-commands__search">${icon('search')}<span class="md-sr-only">${esc(find)}</span><input type="search" placeholder="${esc(find)}" autocomplete="off" spellcheck="false"></label>${layouts.length ? `<fieldset><legend class="md-sr-only">Keyboard layout</legend>${pick}</fieldset>` : ''}</div><p class="md-sr-only" role="status" data-found></p>${groups}<p class="md-commands__none" hidden>No commands match. Try another word, such as “heading”.</p></div>`;
    },

    /** What leads to what, with the columns' names after the block's: "::: pairs First | Then", then "- Analytics: half leave | Usability test: why" */
    pairs(args, body, h) {
      const [from = 'First', to = 'Then'] = cells(args);
      return `<ul class="md-block md-beliefs md-beliefs--pairs">${listItems(body)
        .map(cells)
        .map(([a, b = '']) => `<li><p><span>${esc(from)}</span><strong>${h.inline(a)}</strong></p>${icon('arrow-right')}<p><span>${esc(to)}</span><strong>${h.inline(b)}</strong></p></li>`)
        .join('')}</ul>`;
    },

    /** Things to say, side by side: "- “Tell me more.”" */
    phrases: (args, body, h) =>
      `<ul class="md-block md-phrases"${args ? ` aria-label="${esc(args)}"` : ''}>${listItems(body).map((t) => `<li>${h.inline(t)}</li>`).join('')}</ul>`,

    /** A message in colored parts, and what each part does: "- danger | I couldn’t open that file. | What happened | Plain, and no blame" */
    message(args, body, h) {
      const rows = listItems(body).map(cells);
      return `<div class="md-block md-message"><p class="md-message__text">${rows.map(([tone, text]) => `<span class="md-message__part md-message__part--${esc(tone)}">${h.inline(text)}</span>`).join(' ')}</p><ol>${rows.map(([, , name, why = ''], i) => `<li><strong>${i + 1}. ${h.inline(name)}</strong><span>${h.inline(why)}</span></li>`).join('')}</ol></div>`;
    },

    /** Two versions side by side: "### Title | fail" or "| pass", a picture, then "- {icon} what happens". "::: compare lists" is for two plain lists */
    compare: (args, body, h) =>
      `<div class="md-block md-compare${args === 'lists' ? ' md-compare--lists' : ''}">${sections(body)
        .map((s) => {
          const [title, result = 'pass'] = cells(s.title);
          const mark = result === 'fail' ? 'x' : 'check';
          const at = s.body.search(/^[-*]\s/m);
          const picture = at < 0 ? s.body : s.body.slice(0, at);
          const items = at < 0 ? [] : listItems(s.body.slice(at));
          const lis = items.map((t) => { const [, name = '', text = t] = t.match(/^\{([\w-]+)\}\s*(.*)$/) ?? []; return `<li>${args === 'lists' ? '' : icon(name || mark)}<span>${h.inline(text)}</span></li>`; }).join('');
          return `<section class="md-compare__side md-compare__side--${esc(result)}" aria-label="${esc(title)}"><h3>${args === 'lists' ? icon(mark) : ''}${h.inline(title)}</h3>${h.block(picture.trim())}<ul>${lis}</ul></section>`;
        })
        .join('')}</div>`,

    /** A picture with the button that opens the real thing: "::: try [Check a video](app:/tools/photosensitivity) {scan-search}" */
    try(args, body, h) {
      const m = args.match(/^\[([^\]]+)\]\(([^)\s]+)\)\s*(?:\{([\w-]+)\})?/);
      const link = m ? `<p class="md-try__action"><a class="md-try__button" href="${esc(siteLink(m[2], options.base))}">${m[3] ? icon(m[3]) : ''}<span>${esc(m[1])}</span></a></p>` : '';
      return `<div class="md-block md-try">${h.block(body)}${link}</div>`;
    },

    /** Rows that open: "### Title" and its answer */
    fold: (args, body, h) =>
      `<div class="md-block md-fold">${sections(body).map((s) => `<details><summary><span>${h.inline(s.title)}</span>${icon('chevron-down', 'md-fold__chevron')}</summary><div class="md-fold__body">${h.block(s.body)}</div></details>`).join('')}</div>`,

    /** One large figure and what it means: "::: stat 1 in 4 | adults …" */
    stat(args, body, h) {
      const [figure, caption = ''] = cells(args);
      return `<div class="md-block md-stat"><p class="md-stat__figure"><strong>${esc(figure)}</strong><span>${h.inline(caption)}</span></p><div class="md-stat__body">${h.block(body)}</div></div>`;
    },

    /** "- 4.5:1 | Normal text | Body text, labels" */
    numbers: (args, body, h) =>
      `<ul class="md-block md-numbers">${listItems(body).map(cells).map(([n, t, d = '']) => `<li><strong class="md-numbers__figure">${esc(n)}</strong><strong>${esc(t)}</strong><span>${h.inline(d)}</span></li>`).join('')}</ul>`,

    /** "- success | Report sent | Something worked": each status with its icon, its word and its colors */
    statuses: (args, body, h) =>
      `<ul class="md-block md-statuses">${listItems(body).map(cells).map(([tone, example, use]) => `<li><p class="md-statuses__example md-statuses__example--${esc(tone)}">${icon(STATUS_ICONS[tone] ?? 'info')}<span>${esc(example)}</span></p><div><strong>${esc(tone[0].toUpperCase() + tone.slice(1))}</strong><span>${h.inline(use)}</span><span class="md-statuses__value">${colorValue(`status-${tone}-fg`)} on ${colorValue(`status-${tone}-bg`)}</span></div></li>`).join('')}</ul>`,

    /** Keys as cards: "q | Quit | Always exits safely" */
    'key-cards': (args, body, h) => {
      return `<ul class="md-block md-keycards" aria-label="${esc(args || 'Keys')}">${rowsOf(body).map(([keys, name, text = '']) => `<li><p class="md-keycards__keys">${keys.split(/\s+/).map(keyCap).join(' ')}</p><strong>${esc(name)}</strong><span>${h.inline(text)}</span></li>`).join('')}</ul>`;
    },

    /** A compact index of pages, in columns */
    'page-list': (args, body) =>
      `<ul class="md-block md-pagelist"${args ? ` aria-label="${esc(args)}"` : ''}>${listItems(body)
        .map(pageItem)
        .filter(Boolean)
        .map((p) => `<li><a href="${esc(siteLink(p.href, options.base))}"><span>${esc(p.title)}</span>${icon('arrow-right')}</a></li>`)
        .join('')}</ul>`,
  };
  return blocks;
}

/** Inline: :key[Esc] is a key, and :check[Yes] or :cross[No] an icon with its word */
export const GUIDE_INLINE = /^:(key|check|cross)\[([^\]\n]+)\]/;
export const renderGuideInline = (kind, text) => (kind === 'key' ? keyCaps(text) : verdict(`${kind === 'check' ? 'pass' : 'fail'} ${text}`));

const TERM = { ok: 'ok', err: 'err', warn: 'warn', dim: 'dim', path: 'path', sel: 'sel' };

export function guideFences() {
  return {
    /** Terminal output. {ok|text} {err|…} {warn|…} {dim|…} {path|…} color it, {sel|…} is the selected row, {#1} is a pin */
    terminal(args, body) {
      const html = esc(body)
        .replace(/\{(\w+)\|([^}\n]*)\}/g, (all, kind, text) => (TERM[kind] ? `<span class="md-term-${TERM[kind]}">${text}</span>` : all))
        .replace(/[ \t]*\{#(\d+)\}/g, (_, n) => pin(n));
      const title = args || 'Terminal';
      return `<figure class="md-block md-terminal"><figcaption><span class="md-terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>${esc(title)}</figcaption><pre v-pre tabindex="0" role="group" aria-label="${esc(title)}">${html}</pre></figure>`;
    },

    /** "Find | search Search, funnel Filter": each job's icons, with their meanings */
    'icon-set': (args, body) =>
      `<dl class="md-block md-iconset">${rowsOf(body)
        .map(([job, items = '']) => `<div><dt>${esc(job)}</dt><dd><ul>${items.split(/\s*,\s*/).map((x) => x.match(/^([\w-]+)\s+(.*)$/)).filter(Boolean).map(([, name, text]) => `<li><span class="md-tile">${icon(name)}</span>${esc(text)}</li>`).join('')}</ul></dd></div>`)
        .join('')}</dl>`,

    /** "xl | 24 / 32 | Token library | Page titles": each size as itself */
    'type-scale': (args, body) =>
      `<ul class="md-block md-typescale">${rowsOf(body).map(([name, size, sample, use]) => `<li><code>${esc(name)}</code><span class="md-typescale__sample md-type--${esc(name)}">${name === '2xs' ? `<span class="md-badge md-badge--success">${esc(sample)}</span>` : esc(sample)}</span><span class="md-typescale__size">${esc(size)}</span><span class="md-typescale__use">${esc(use)}</span></li>`).join('')}</ul>`,

    /**
     * "secret | SECRET | Red | The middle classified level": each classification or CUI marking as a banner. The colors are
     * the --md-mark-… values in guide-blocks.css; enhance.js reads them to fill in the code and the contrast.
     */
    markings: (args, body) =>
      `<ul class="md-block md-markings" aria-label="${esc(args || 'Markings')}">${rowsOf(body)
        .map(([name, words, color, text = '']) => `<li data-md-marking><p class="md-marking md-marking--${esc(name)}">${esc(words)}</p><p><strong>${esc(color)}</strong><span>${esc(text)}</span></p><p class="md-markings__values"><code data-value></code><span data-contrast></span></p></li>`)
        .join('')}</ul>`,

    /** "Regular | 400 | Body text" */
    'type-weights': (args, body) =>
      `<ul class="md-block md-weights">${rowsOf(body).map(([name, weight, use]) => `<li><span class="md-weights__sample md-weight--${esc(weight)}" aria-hidden="true">Aa</span><strong>${esc(name)} <span>${esc(weight)}</span></strong><span>${esc(use)}</span></li>`).join('')}</ul>`,

    /** The typeface at display size, and what it's for */
    typeface: (args, body, h) =>
      `<div class="md-block md-typeface"><div class="md-typeface__sample"><p class="md-typeface__name">${esc(args || 'Inter')}</p><p aria-hidden="true">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p></div><div class="md-typeface__text">${h.block(body)}</div></div>`,

    /** "Small | app-shadow-sm | Cards, panels": each level in both themes, with its live value */
    'shadow-levels'(args, body) {
      const rows = rowsOf(body);
      const stage = (scheme) => `<div class="md-shadows__stage" data-scheme="${scheme}"><p>${scheme === 'light' ? 'Light' : 'Dark'}</p><ul>${rows.map(([name, token]) => `<li data-md-shadow="${esc(tokenVar(token))}">${esc(name)}</li>`).join('')}</ul></div>`;
      return `<div class="md-block md-shadows"><div class="md-shadows__stages">${stage('light')}${stage('dark')}</div><ul class="md-shadows__notes">${rows.map(([name, token, use]) => `<li><strong>${esc(name)}</strong><span>${esc(use)}</span><code>--${esc(token)}</code><span class="md-shadows__value" data-md-shadow-value="${esc(tokenVar(token))}"></span></li>`).join('')}</ul></div>`;
    },

    /**
     * Text colors against backgrounds: "On | White surface-raised | Navy app-action", then "Link | app-link" for each row.
     * Always the light theme, so the names stay true. The browser measures every ratio. The sample is only a picture:
     * some are meant to be unreadable, and the ratio and result under each one say so in words.
     */
    'contrast-pairs'(args, body) {
      const [[, ...backgrounds], ...texts] = rowsOf(body);
      const grounds = backgrounds.map((b) => b.match(/^(.*)\s+(\S+)$/)?.slice(1) ?? [b, b]);
      const head = grounds.map(([name]) => `<th scope="col">${esc(name)}</th>`).join('');
      const cell = (token, [, ground]) => `<td data-md-pair="${esc(tokenVar(token))}" data-against="${esc(tokenVar(ground))}"><span class="md-pairs__sample" aria-hidden="true" inert>Aa</span><span class="md-pairs__result" data-result></span></td>`;
      const rows = texts.map(([name, token]) => `<tr><th scope="row">${esc(name)}</th>${grounds.map((g) => cell(token, g)).join('')}</tr>`).join('');
      return `<div class="md-block md-pairs" tabindex="0" role="group" aria-label="${esc(args || 'Color pairs')}"><table><caption class="md-sr-only">${esc(args || 'Color pairs')}</caption><thead><tr><td></td>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    },

    /** Who does what at each step: "| Arrives | Check" for the steps, then "Person {user} | | Looks at two" for each row. "AI {sparkles}" rows get the AI color, and a "*Research* {search}" row is the one to look at */
    lanes(args, body, h) {
      const [[, ...steps], ...rows] = body.split('\n').filter((l) => l.trim()).map(cells);
      // A starred row is the one to look at: it keeps the accent, and the columns are dates or sprints, so they have no numbers
      const starred = rows.some(([who]) => who.startsWith('*'));
      const head = steps.map((x, i) => `<th scope="col">${starred ? '' : `${pin(i + 1)} `}${esc(x)}</th>`).join('');
      const lane = ([who, ...does]) => {
        const [, label, mark] = who.match(/^(.*?)\s*\{([\w-]+)\}$/) ?? [who, who, 'user'];
        const name = label.replace(/^\*(.*)\*$/, '$1');
        return `<tr class="md-lanes__row--${mark === 'sparkles' ? 'ai' : name === label ? 'person' : 'main'}"><th scope="row">${icon(mark)}<span>${esc(name)}</span></th>${does.map((x) => `<td>${x ? `<div>${h.inline(x)}</div>` : quiet('Nothing')}</td>`).join('')}</tr>`;
      };
      return `<div class="md-block md-lanes${starred ? ' md-lanes--starred' : ''}" tabindex="0" role="group" aria-label="${esc(args || 'Who does what')}"><table><caption class="md-sr-only">${esc(args || 'Who does what')}</caption><thead><tr><td></td>${head}</tr></thead><tbody>${rows.map(lane).join('')}</tbody></table></div>`;
    },

    /** Names from back to front, one per line */
    layers: (args, body) =>
      `<div class="md-block md-layers"><span class="md-layers__end">Back</span><ol>${rowsOf(body).map(([name]) => `<li><span aria-hidden="true"></span>${esc(name)}</li>`).join('')}</ol><span class="md-layers__end md-layers__end--front">Front</span></div>`,

    /** "4 | 16 | Between cards": each step at its real size */
    'space-scale': (args, body) =>
      `<ul class="md-block md-spacescale">${rowsOf(body).map(([step, px, use]) => `<li><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="${Number(px)}" height="${Number(px)}" y="${48 - Number(px)}" rx="2" /></svg><strong>${esc(px)}px <span>step ${esc(step)}</span></strong><span>${esc(use)}</span></li>`).join('')}</ul>`,

    /** "6px | Buttons": the corner enlarged. "Fully round" is a circle */
    corners: (args, body) =>
      `<ul class="md-block md-corners">${rowsOf(body)
        .map(([size, use]) => {
          const px = parseInt(size, 10);
          return `<li><svg viewBox="0 0 120 84" aria-hidden="true" focusable="false"><rect x="1" y="1" width="240" height="168" rx="${Number.isNaN(px) ? 84 : px * 2.4}" /></svg><strong>${esc(size)}</strong><span>${esc(use)}</span></li>`;
        })
        .join('')}</ul>`,
  };
}
