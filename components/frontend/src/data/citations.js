/**
 * Turns the [key] in a page's words into the source's number, counted in reading
 * order. A source keeps its number when it's cited again, marked "+" so only the
 * first gets the link back. Used by patternPages.js and componentPages.js; the
 * numbers are drawn by PatternText and UiCite.
 */
export function citations(sources, file) {
  const order = [];
  const cite = (key) => {
    if (!sources[key]) throw new Error(`${file}: there's no source called "${key}"`);
    const again = order.includes(key);
    if (!again) order.push(key);
    return { cite: order.indexOf(key) + 1, again };
  };
  return {
    read: (text) =>
      text.replace(/\[(\w+)\]/g, (_, key) => {
        const { cite: number, again } = cite(key);
        return `[${number}${again ? '+' : ''}]`;
      }),
    /** An item with a `cite` key gets its number instead */
    readItem: (item) => (item.cite ? { ...item, ...cite(item.cite) } : item),
    /** The sources cited so far, in order. Call it last */
    cited: () => order.map((key) => sources[key]),
  };
}
