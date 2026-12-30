<template>
  <figure class="picture" :class="{ 'picture-bare': bare }">
    <!-- A picture made of real controls: nothing in it can be used, so it's inert, and `alt` says what it shows -->
    <div class="picture-frame" inert><PatternPart v-for="(part, index) in parts" :key="index" :part="part" /></div>
    <figcaption v-if="alt" class="sr-only">{{ alt }}</figcaption>
  </figure>
</template>

<script setup>
import PatternPart from './PatternPart.vue';

/** A small picture of a code pattern in use, from the parts in data/patternPages.js */
defineProps({
  /** Each { kind, … }: see PatternPart */
  parts: { type: Array, required: true },
  /** What it shows, for people who can't see it. Leave out when the words beside it say so already */
  alt: { type: String, default: '' },
  /** No card around it, for a picture that is one already, such as a dialog */
  bare: { type: Boolean, default: false },
});
</script>

<style scoped>
.picture {
  @apply w-full min-w-0;
}
.picture-frame {
  @apply flex flex-col gap-3.5 rounded-card border border-line bg-surface-raised p-4 text-sm text-ink-strong;
}
.picture-bare .picture-frame {
  @apply border-0 bg-transparent p-0;
}
</style>
