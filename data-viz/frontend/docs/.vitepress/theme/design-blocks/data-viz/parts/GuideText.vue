<template>
  <template v-for="(piece, index) in pieces" :key="index"><GuideCite v-if="piece.source" :source="piece.source" /><template v-else>{{ piece.text }}</template></template>
</template>

<script setup>
import { computed } from 'vue';
import GuideCite from './GuideCite.vue';

/** A line of a guide's text. `[^types]` in it is the source with that name in the Markdown page. */
const props = defineProps({
  text: { type: String, required: true },
});

const pieces = computed(() => [...props.text.matchAll(/\[\^([\w-]+)\]|([^[]+|\[)/g)].map(([, source, text]) => ({ source, text })));
</script>
