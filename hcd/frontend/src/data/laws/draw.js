/**
 * What the small pictures of the laws of UX are made of. LawScene.vue draws
 * them on a 300 by 150 sheet: x and y are from the top left corner. `tone`
 * names a color: quiet, plain, soft, accent, action, alert or outline.
 */
export const dot = (x, y, tone = 'quiet', r = 8) => ({ kind: 'dot', x, y, r, tone });
export const box = (x, y, width, height, tone = 'plain', r = 5) => ({ kind: 'box', x, y, width, height, r, tone });
export const line = (x1, y1, x2, y2, tone = 'quiet') => ({ kind: 'line', x1, y1, x2, y2, tone });
/** A curve or other shape, as SVG path data */
export const path = (d, tone = 'accent') => ({ kind: 'path', d, tone });
/** `y` is the middle of the text. size: sm, md or lg. align: start, middle or end */
export const text = (x, y, words, tone = 'ink', size = 'sm', align = 'middle') => ({ kind: 'text', x, y, words, tone, size, align });
export const chip = (x, y, width, words, tone = 'plain', height = 22) => [box(x, y, width, height, tone), text(x + width / 2, y + height / 2, words, tone === 'action' ? 'on-action' : 'ink')];
export const dots = (x, y, columns, rows, gap, tone = () => 'quiet') => Array.from({ length: columns * rows }, (_, i) => dot(x + (i % columns) * gap, y + Math.floor(i / columns) * gap, tone(i)));

/**
 * Parts of an example screen, drawn by LawScreen.vue. `pin` is the number of
 * the note that explains the part.
 */
export const heading = (words, pin) => ({ kind: 'heading', words, pin });
export const say = (words, pin) => ({ kind: 'say', words, pin });
export const link = (words, pin) => ({ kind: 'link', words, pin });
/** Big choices side by side: [icon, words, chosen, pin] */
export const tiles = (...items) => ({ kind: 'tiles', items: items.map(([icon, words, on, pin]) => ({ icon, words, on, pin })) });
/** A list in a box: [icon, words, detail, chosen, pin]. The icon can be '' */
export const rows = (...items) => ({ kind: 'rows', items: items.map(([icon, words, detail, on, pin]) => ({ icon, words, detail, on, pin })) });
export const chips = (items, on = '', pin) => ({ kind: 'chips', items, on, pin });
/** { value, hint, error, icon, pin } */
export const field = (label, options = {}) => ({ kind: 'field', label, ...options });
/** The first button is the main one, unless `main` is false */
export const buttons = (items, pin, main = true) => ({ kind: 'buttons', items, pin, main });
export const meter = (value, words, pin) => ({ kind: 'meter', value, words, pin });
/** tone: info, success, warning or danger */
export const note = (tone, words, pin) => ({ kind: 'note', tone, words, pin });
/** Parts side by side, such as a search field and a link */
export const row = (...parts) => ({ kind: 'row', parts });
/** Parts in a box of their own */
export const group = (parts, pin) => ({ kind: 'group', parts, pin });
