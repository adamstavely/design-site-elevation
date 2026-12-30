<template>
  <DataVizArt :name="`patterns/${name}`" :class="SIZES[size]" />
</template>

<script setup>
import DataVizArt from './DataVizArt.vue';

/** A dashboard pattern's drawing. Decorative: keep its name beside it. */
const SIZES = { sm: 'w-7 h-7 shrink-0', md: 'w-8 h-8 shrink-0', lg: 'w-12 h-12 shrink-0' };

defineProps({
  /** Its file in public/svgs/data-viz/patterns */
  name: { type: String, required: true },
  size: { type: String, default: 'md', validator: (v) => ['sm', 'md', 'lg'].includes(v) },
});
</script>
