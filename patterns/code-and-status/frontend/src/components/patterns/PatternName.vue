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

/** A patterns library pattern's name over what it's for. The name links to its page when it has one. */
const props = defineProps({
  pattern: { type: Object, required: true },
});

const page = computed(() => patternPage(props.pattern.name));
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
