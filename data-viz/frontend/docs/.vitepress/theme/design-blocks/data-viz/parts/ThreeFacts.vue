<template>
  <dl class="facts">
    <div v-for="[icon, term, text] in facts" :key="term" class="fact">
      <dt class="fact-term"><AppIcon :name="icon" class="text-base" />{{ term }}</dt>
      <dd class="fact-text">{{ text }}</dd>
    </div>
  </dl>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';

/** Three short facts side by side, each [icon, name, text] */
defineProps({
  facts: { type: Array, required: true },
});
</script>

<style scoped>
.facts {
  @apply grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0;
}
.fact {
  @apply px-5 py-3.5;
}
.fact-term {
  @apply flex items-center gap-1.5 text-sm font-semibold text-ink-strong;
}
.fact-text {
  @apply mt-1 text-sm leading-relaxed text-ink-secondary;
}
</style>
