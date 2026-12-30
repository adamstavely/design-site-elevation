<template>
  <div class="figure"><DataVizArt :name="name" :alt="alt" class="w-full max-w-lg" /></div>
</template>

<script setup>
import DataVizArt from './parts/DataVizArt.vue';

/** A diagram in a card of its own */
defineProps({
  /** Its path in public/svgs/data-viz */
  name: { type: String, required: true },
  /** What it shows, in words */
  alt: { type: String, required: true },
});
</script>

<style scoped>
.figure {
  @apply grid place-items-center rounded-card border border-line bg-surface-raised p-6;
}
</style>
