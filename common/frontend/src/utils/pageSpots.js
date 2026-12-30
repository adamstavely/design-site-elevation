/** Every spot illustration's name. Only the names: SpotArt loads the pictures. */
const names = Object.keys(import.meta.glob('../assets/illustrations/spot/**/*.svg')).map((file) => file.replace(/^.*\/spot\/|\.svg$/g, ''));

/**
 * The illustration for a page, by its address: "/tools/color-contrast" is
 * "tools/color-contrast-checker". Its own section's folder comes first. Empty
 * when it has none.
 */
export function spotFor(path) {
  const parts = path.split('/').filter(Boolean);
  const slug = parts.at(-1);
  if (!slug) return 'site/home';
  const section = `${parts[0]}/`;
  const own = names.filter((name) => name.startsWith(section));
  const endsWith = (list) => list.find((name) => name.endsWith(`/${slug}`));
  return endsWith(own) ?? own.find((name) => name.startsWith(`${section}${slug}-`)) ?? endsWith(names) ?? '';
}
