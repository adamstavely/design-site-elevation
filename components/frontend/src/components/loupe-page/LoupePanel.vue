<template>
  <div class="panel">
    <div class="panel-head">
      <span class="flex items-center gap-1.5"><AppIcon name="scan-eye" class="text-base" /><strong class="flex-1 text-base font-semibold text-ink-strong">Loupe</strong><PartPin :number="number" /></span>
      <span class="text-ink-secondary">{{ EXAMPLE.width }} × {{ EXAMPLE.height }}px • Large</span>
    </div>
    <div class="panel-part">
      <UiCheckbox :model-value="true" label="Component highlights" />
      <UiCheckbox :model-value="true" label="Breakpoint ruler" />
      <UiCheckbox :model-value="layouts" label="Layout inspector" />
    </div>
    <div v-if="sizes" class="panel-part panel-sizes"><LoupeSizes :sizes="SIZES.slice(1, 4)" short /></div>
  </div>
</template>

<script setup>
import { EXAMPLE, SIZES } from '../../data/loupePage.js';
import PartPin from '../patterns/PartPin.vue';
import { UiCheckbox } from '../ui';
import LoupeSizes from './LoupeSizes.vue';

/** A drawing of Loupe's panel. Put it in something inert: its checkboxes do nothing. */
defineProps({
  number: { type: Number, default: 0 },
  /** The layout inspector is on */
  layouts: { type: Boolean, default: false },
  /** Shows the list of screen sizes too */
  sizes: { type: Boolean, default: false },
});
</script>

<style scoped>
.panel {
  @apply w-56 max-w-full rounded-card border border-line-strong bg-surface-raised text-xs text-ink shadow-overlay;
}
.panel-head {
  @apply flex flex-col gap-0.5 px-3.5 py-2.5 border-b border-line;
}
.panel-part {
  @apply flex flex-col gap-1.5 px-3.5 py-2.5;
}
.panel-sizes {
  @apply border-t border-line;
}
</style>
