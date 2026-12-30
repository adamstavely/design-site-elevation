<template>
  <template v-for="(piece, index) in pieces" :key="index"><UiCode v-if="piece.code">{{ piece.code }}</UiCode><UiCite v-else-if="piece.cite" :number="piece.cite" :again="piece.again" /><template v-else>{{ piece.text }}</template></template>
</template>

<script setup>
import { computed } from 'vue';
import { UiCite, UiCode } from '../ui';

/** A line from data/patternPages.js or data/components/: `code` in backticks, and [2] for source 2. [2+] is a source cited higher on the page. */
const props = defineProps({
  text: { type: String, required: true },
});

// The number of a source sits right against the word it follows
const pieces = computed(() =>
  [...props.text.replace(/\s+(?=\[\d)/g, '').matchAll(/`([^`]+)`|\[(\d+)(\+)?\]|([^`[]+)/g)].map(([, code, cite, again, text]) => ({
    code,
    cite: Number(cite) || 0,
    again: !!again,
    text,
  })),
);
</script>
