// Writes the code under "Try it", for the pages in this folder

const quoted = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** label="Email", safe for whatever someone types into the setting */
export const attribute = (name, value) => `${name}="${quoted(value)}"`;

/** <UiInput … />, one attribute to a line. Empty ones are left out */
export const tag = (name, attributes) => [`<${name}`, ...attributes.filter(Boolean).map((line) => `  ${line}`), '/>'].join('\n');
