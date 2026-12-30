<template>
  <span>
    <router-link v-if="page" :to="page" class="pattern-name pattern-name-link">{{ pattern.name }}</router-link>
    <span v-else class="pattern-name">{{ pattern.name }}</span>
    <span class="pattern-about">{{ pattern.description }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue';
import { patternPage } from '../../composables/useComponentPatternStatus.js';

/** A pattern's or component's name over what it's for. The name links to its page when it has one. */
const props = defineProps({
  pattern: { type: Object, required: true },
  /** Its page, when it isn't a pattern: a component's documentation, or null when it has none */
  to: { type: String, default: undefined },
});

const page = computed(() => (props.to === undefined ? patternPage(props.pattern.name) : props.to));
</script>

<style scoped>
.pattern-name {
  @apply text-base font-semibold text-ink-strong;
}
.pattern-name-link {
  @apply text-link hover:underline underline-offset-4 rounded-control;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.pattern-about {
  @apply block text-sm font-normal text-ink-secondary;
}
</style>
