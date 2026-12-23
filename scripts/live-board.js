/**
 * Runs a design board's own code in a plain web page: fills its {{holes}},
 * shows and hides its <sc-if> parts, connects its events, and updates them
 * when the board calls setState(). Just enough of the canvas's format for the
 * boards in this repo. Added to the page by render-artboards.mjs.
 */
class DCLogic {
  props = {};
  setState(change) {
    this.state = { ...this.state, ...(typeof change === 'function' ? change(this.state) : change) };
    this.update?.();
  }
}

function runBoard(Component) {
  const board = new Component();
  const updates = []; // each takes the board's current values and applies one hole
  const refs = [];
  const events = {}; // the latest handlers, by hole name
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const whole = (text) => text.match(/^\{\{\s*([^}]+?)\s*\}\}$/)?.[1];

  for (const el of document.body.querySelectorAll('*')) {
    if (el.localName === 'script') continue;
    for (const { name, value } of [...el.attributes]) {
      if (!value.includes('{{')) continue;
      const key = whole(value);
      if (el.localName === 'sc-if') {
        if (name === 'value') updates.push((v) => { el.style.display = v[key] ? 'contents' : 'none'; });
      } else if (name === 'ref') {
        el.removeAttribute(name);
        refs.push((v) => v[key](el));
      } else if (name.startsWith('on')) {
        el.removeAttribute(name);
        el.addEventListener(name.slice(2), (e) => events[key](e));
        updates.push((v) => { events[key] = v[key]; });
      } else {
        updates.push((v) => el.setAttribute(name, value.replace(HOLE, (_, k) => v[k] ?? '')));
      }
    }
  }
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const node = texts.currentNode;
    const text = node.data;
    if (!text.includes('{{') || node.parentNode.localName === 'script') continue;
    updates.push((v) => { node.data = text.replace(HOLE, (_, k) => v[k] ?? ''); });
  }

  board.update = () => {
    const values = board.renderVals();
    updates.forEach((apply) => apply(values));
  };
  board.update();
  const values = board.renderVals();
  refs.forEach((give) => give(values));
  board.componentDidMount?.();
}
