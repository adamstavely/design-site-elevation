<template>
  <div class="annotated" :class="{ 'annotated-stacked': stacked }">
    <UiGridPanel>
      <DemoScreen :description="description" :bare="bare"><slot /></DemoScreen>
    </UiGridPanel>
    <NumberedNotes :notes="notes" :columns="stacked" />
  </div>
</template>

<script setup>
import { UiGridPanel } from '../ui';
import DemoScreen from './DemoScreen.vue';
import NumberedNotes from './NumberedNotes.vue';

/** An example screen beside its numbered notes. Mark parts of the screen with DemoPart. */
defineProps({
  /** What the screen shows, in words, for people who can't see it */
  description: { type: String, required: true },
  notes: { type: Array, required: true },
  /** The notes go under the screen, in two columns, like `::: annotated` on the guidelines site */
  stacked: { type: Boolean, default: false },
  /** The drawing has a frame of its own */
  bare: { type: Boolean, default: false },
});
</script>

<style scoped>
.annotated {
  @apply grid lg:grid-cols-2 items-start gap-6;
}
.annotated-stacked {
  @apply lg:grid-cols-1;
}
</style>
