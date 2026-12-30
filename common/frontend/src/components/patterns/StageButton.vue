<template>
  <button type="button" class="stage" :aria-pressed="pressed">
    <span class="stage-bar" :class="count ? `stage-bar-${stage.tone}` : 'stage-bar-empty'" />
    <span class="stage-name"><AppIcon :name="stage.icon" class="text-base" :class="`stage-icon-${stage.tone}`" />{{ stage.label }}</span>
    <span class="stage-count">{{ count }}</span>
  </button>
</template>

<script setup>
import { computed } from 'vue';
import { AppIcon } from '../ui';

/** One stage of a StageBar: its share of the bar, its name and how many are at it */
const props = defineProps({
  stage: { type: Object, required: true },
  count: { type: Number, required: true },
  pressed: { type: Boolean, default: false },
});

// An empty stage still needs room for its name
const share = computed(() => props.count || 0.8);
</script>

<style scoped>
.stage {
  @apply min-w-0 lg:min-w-fit rounded-control text-left text-ink-strong;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 outline-focus;
  flex: v-bind(share) 1 0;
}
.stage-bar {
  @apply block h-3 rounded-mark;
}
.stage:hover .stage-bar,
.stage[aria-pressed='true'] .stage-bar {
  @apply ring-2 ring-offset-2 ring-line-control;
}
.stage[aria-pressed='true'] .stage-bar {
  @apply ring-accent;
}
.stage-bar-success {
  @apply bg-success-solid;
}
.stage-bar-accent {
  @apply bg-accent;
}
.stage-bar-neutral {
  @apply bg-ink-muted;
}
.stage-bar-warning {
  @apply bg-warning;
}
.stage-bar-danger {
  @apply bg-danger-solid;
}
.stage-bar-empty {
  @apply bg-fill-strong;
}
.stage-name {
  @apply flex items-center gap-2 mt-3 font-semibold lg:whitespace-nowrap;
}
.stage-count {
  @apply block mt-0.5 text-2xl font-semibold tracking-tight tabular-nums;
}
.stage-icon-success {
  @apply text-success;
}
.stage-icon-accent {
  @apply text-accent-text;
}
.stage-icon-neutral {
  @apply text-ink-muted;
}
.stage-icon-warning {
  @apply text-warning;
}
.stage-icon-danger {
  @apply text-danger;
}
</style>
