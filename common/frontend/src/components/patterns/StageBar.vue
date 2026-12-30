<template>
  <div class="stages">
    <div class="stages-row">
      <StageButton v-for="stage in stages" :key="stage.value" :stage="stage" :count="counts[stage.value]" :pressed="stage.value === modelValue" @click="emit('update:modelValue', stage.value === modelValue ? all : stage.value)" />
    </div>
    <p class="stages-note"><slot /></p>
  </div>
</template>

<script setup>
import StageButton from './StageButton.vue';

/** How many things sit at each lifecycle stage, as one bar split by size. Each part is a button that picks its stage; pressing it again goes back to `all`. The slot is the line under it. */
defineProps({
  modelValue: { type: String, required: true },
  /** { value, label, icon, tone } in order: STATUSES in useComponentPatternStatus.js */
  stages: { type: Array, required: true },
  /** How many are at each stage, by its value */
  counts: { type: Object, required: true },
  /** The value when no stage is picked */
  all: { type: String, default: 'all' },
});
const emit = defineEmits(['update:modelValue']);
</script>

<style scoped>
.stages {
  @apply rounded-card border border-line bg-surface-raised p-6;
}
.stages-row {
  @apply grid grid-cols-2 gap-x-2.5 gap-y-5 lg:flex lg:items-start;
}
.stages-note {
  @apply mt-4 pt-3.5 border-t border-line text-ink-secondary;
}
</style>
