<template>
  <span class="reading-time"><AppIcon name="clock" class="text-base" />{{ minutes }} min read</span>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** How long a guide takes to read, in its hero */
defineProps({
  minutes: { type: Number, required: true },
});
</script>

<style scoped>
.reading-time {
  @apply inline-flex items-center gap-1.5 text-sm text-ink-secondary;
}
</style>
