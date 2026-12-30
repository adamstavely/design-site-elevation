<template>
  <ul class="choices">
    <li v-for="choice in choices" :key="choice.when">
      <router-link v-if="choice.to" :to="choice.to" class="choice choice-link"><span class="choice-when">{{ choice.when }}</span><span class="choice-name">{{ choice.label }}<AppIcon name="arrow-right" class="text-sm" /></span></router-link>
      <p v-else class="choice"><span class="choice-when">{{ choice.when }}</span><span v-if="choice.label" class="text-ink-secondary">{{ choice.label }}</span><UiPill v-else tone="accent">This one</UiPill></p>
    </li>
  </ul>
</template>

<script setup>
import { AppIcon, UiPill } from '../ui';

/** What someone needs, and the pattern or component for it. Each is { when, to, label }: with only `when` it's this page, and with no `to` it has no page yet. */
defineProps({
  choices: { type: Array, required: true },
});
</script>

<style scoped>
.choices {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.choice {
  @apply flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5;
}
.choice-link {
  @apply transition-colors hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
.choice-when {
  @apply grow basis-52 min-w-0 text-ink-strong;
}
.choice-name {
  @apply inline-flex items-center gap-1.5 font-medium text-link;
}
</style>
