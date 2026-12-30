/** Every page of this site, read at build time: DocNotFound.vue suggests the ones like an address that doesn't exist */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pagesFrom } from '../design-blocks/pages.js';

const docsDir = fileURLToPath(new URL('../../', import.meta.url));

export default {
  watch: ['../../**/*.md'],
  load(files) {
    const resolvePage = pagesFrom(docsDir);
    return files
      .map((file) => `/${path.relative(docsDir, path.resolve(file)).replace(/\\/g, '/').replace(/\.md$/, '')}`)
      .filter((link) => link !== '/README' && !link.includes('/node_modules/'))
      .map((link) => ({ path: link, ...resolvePage(link) }))
      .filter((page) => page.title);
  },
};
