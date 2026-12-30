<template>
  <code><span v-for="(piece, index) in pieces" :key="index" :class="piece.kind && `code-${piece.kind}`">{{ piece.text }}</span></code>
</template>

<script setup>
import { computed } from 'vue';

/** Code with its tag names and quoted text in color, for a dark code panel. The color only helps scanning: nothing depends on it. */
const props = defineProps({
  code: { type: String, required: true },
});

// A tag's name, or quoted text on one line. An apostrophe inside a word ("can't") doesn't open a quote
const PIECES = /(<\/?)([a-zA-Z][\w-]*)|(\w')|("[^"\n]*"|'[^'\n]*')/g;

const pieces = computed(() => {
  const found = [];
  const add = (text, kind = '') => {
    if (!text) return;
    const last = found[found.length - 1];
    if (last && last.kind === kind) last.text += text;
    else found.push({ text, kind });
  };
  let at = 0;
  for (const match of props.code.matchAll(PIECES)) {
    add(props.code.slice(at, match.index));
    const [whole, open, tag, , quoted] = match;
    if (tag) {
      add(open);
      add(tag, 'tag');
    } else add(whole, quoted ? 'string' : '');
    at = match.index + whole.length;
  }
  add(props.code.slice(at));
  return found;
});
</script>

<style scoped>
.code-tag {
  @apply text-codeblock-tag;
}
.code-string {
  @apply text-codeblock-string;
}
</style>
