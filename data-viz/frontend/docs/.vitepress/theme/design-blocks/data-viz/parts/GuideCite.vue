<template>
  <sup v-if="cite" class="md-fn"><a :id="first ? cite.ref : undefined" :href="`#md-fn-${source}`" :aria-label="`Source ${cite.number}`">[{{ cite.number }}]</a></sup>
</template>

<script setup>
import { inject } from 'vue';

/** A source's number inside a picture or list. `source` is its name in the page: `[^types]` there is source="types" here. The page names the ones a picture cites: `<PatternPairs cites="process" />`. */
const props = defineProps({
  source: { type: String, required: true },
});

const { cites, shown } = inject('guide-cites', { cites: {}, shown: new Set() });
const cite = cites[props.source];
// The source links back to the first one
const first = !shown.has(props.source);
shown.add(props.source);
</script>
