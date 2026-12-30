<template>
  <figure class="law-screen" :class="{ 'law-screen-small': !title }">
    <!-- A picture of a screen, not one: nothing in it can be used, so it's inert, and the caption says what it shows -->
    <div class="law-screen-frame" inert>
      <p v-if="title" class="law-screen-bar"><AppIcon :name="icon" class="text-base" />{{ title }}</p>
      <div class="law-screen-body"><LawScreenPart v-for="(part, index) in parts" :key="index" :part="part" /></div>
    </div>
    <figcaption class="sr-only">{{ title ? `An example screen, ${title}` : 'Example' }}: {{ described }}</figcaption>
  </figure>
</template>

<script setup>
import { computed } from 'vue';
import { AppIcon } from '../ui';
import LawScreenPart from './LawScreenPart.vue';

/** An example screen, from the parts in data/laws/draw.js. With a `title` it's a window; without one, a small card for a do or a don't. */
const props = defineProps({
  parts: { type: Array, required: true },
  title: { type: String, default: '' },
  icon: { type: String, default: 'app-window' },
});

const words = (part) => {
  if (part.parts) return part.parts.map(words).join(', ');
  if (part.kind === 'field') return [`${part.label} field`, part.value && `filled in with ${part.value}`, part.hint, part.error && `error: ${part.error}`].filter(Boolean).join(', ');
  if (part.kind === 'buttons') return part.items.map((b) => `${b} button`).join(', ');
  if (part.kind === 'chips') return part.items.map((c) => (c === part.on ? `${c} (chosen)` : c)).join(', ');
  if (part.items) return part.items.map((i) => [i.words, i.detail, i.on && '(stands out)'].filter(Boolean).join(' ')).join(', ');
  return part.words;
};
const described = computed(() => `${props.parts.map(words).join('. ')}.`.replace(/([.?!:])\./g, '$1'));
</script>

<style scoped>
.law-screen {
  @apply w-full max-w-xl mx-auto;
}
.law-screen-small {
  @apply max-w-64;
}
.law-screen-frame {
  @apply overflow-hidden rounded-tile border border-line bg-surface-raised text-sm text-ink shadow-raised;
}
.law-screen-small .law-screen-frame {
  @apply shadow-none;
}
.law-screen-bar {
  @apply flex items-center gap-2.5 px-5 py-3.5 border-b border-line font-semibold text-ink-strong;
}
.law-screen-body {
  @apply flex flex-col gap-3 p-5;
}
.law-screen-small .law-screen-body {
  @apply gap-2 p-4;
}
</style>
