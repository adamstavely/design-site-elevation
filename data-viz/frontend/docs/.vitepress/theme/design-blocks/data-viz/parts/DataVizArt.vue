<template>
  <!-- Inlined (not <img>) so the drawing follows the site's .dark class -->
  <div class="art" :role="alt ? 'img' : undefined" :aria-label="alt || undefined" :aria-hidden="alt ? undefined : true" v-html="markup"></div>
</template>

<script>
// Shared by every copy, so a drawing used many times on a page loads once
const cache = new Map();
const loaders = import.meta.glob('../../../../../../public/svgs/data-viz/**/*.svg', { query: '?raw', import: 'default' });
const load = (name) => {
  if (!cache.has(name)) cache.set(name, loaders[`../../../../../../public/svgs/data-viz/${name}.svg`]?.().catch(() => '') ?? '');
  return cache.get(name);
};
</script>

<script setup>
import { ref, useId, watch } from 'vue';

/** One of the dashboard drawings in public/svgs/data-viz, by its path: "types/static", "patterns/data-derived". It fills the width it's given. */
const props = defineProps({
  name: { type: String, required: true },
  /** What it shows. Leave it out when the words beside it already say so */
  alt: { type: String, default: '' },
});

const markup = ref('');
const id = useId();

watch(
  () => props.name,
  async (name) => {
    const svg = await load(name);
    if (props.name !== name) return;
    // Ids are unique to each copy, and the drawing's own <title> would show as a tooltip
    markup.value = svg
      .replace(/<title>[\s\S]*?<\/title>/g, '')
      .replace(/\bid="([^"]+)"/g, `id="$1-${id}"`)
      .replace(/url\(#([^)]+)\)/g, `url(#$1-${id})`);
  },
  { immediate: true },
);
</script>

<style scoped>
.art {
  @apply min-w-0;
}
.art :deep(svg) {
  @apply block w-full h-auto;
}
</style>
