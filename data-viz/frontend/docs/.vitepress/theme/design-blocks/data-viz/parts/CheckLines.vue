<template>
  <ul class="checks">
    <li v-for="item in items" :key="item" class="check"><AppIcon name="check" class="check-icon" /><span class="min-w-0"><GuideText :text="item" /></span></li>
  </ul>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import GuideText from './GuideText.vue';

/** Short things to do, each with a check */
defineProps({
  items: { type: Array, required: true },
});
</script>

<style scoped>
.checks {
  @apply grid gap-x-4 gap-y-1.5 text-base text-ink-secondary;
}
.check {
  @apply flex items-start gap-2;
}
.check-icon {
  @apply mt-0.5 shrink-0 text-base text-success;
}
</style>
