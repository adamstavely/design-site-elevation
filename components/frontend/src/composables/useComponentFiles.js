import { ref } from 'vue';
import apiClient from '../services/api.js';

const FILES = [
  { key: 'figma', icon: 'pen-tool', title: 'Figma', body: 'The design, with every state' },
  { key: 'github', icon: 'code-xml', title: 'GitHub', body: 'The code, and its tests' },
];

/**
 * Where a component's design and code are (GET /api/v1/component-metadata). The
 * server sends a link only when COMPONENT_FIGMA_URL_TEMPLATE or
 * COMPONENT_SOURCE_URL_TEMPLATE is set, so this is empty until then.
 */
export function useComponentFiles(id) {
  const files = ref([]);
  apiClient
    .get('/api/v1/component-metadata')
    .then(({ data }) => {
      const links = data?.[id]?.links ?? {};
      files.value = FILES.filter(({ key }) => links[key]).map(({ key, ...file }) => ({ ...file, href: links[key] }));
    })
    .catch(() => {
      files.value = [];
    });
  return files;
}
