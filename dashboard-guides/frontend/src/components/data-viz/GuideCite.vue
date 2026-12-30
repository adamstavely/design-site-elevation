<template>
  <UiCite v-if="number" :number="number" again />
</template>

<script setup>
import { computed, inject } from 'vue';
import { UiCite } from '../ui';

/** A source's number inside one of a guide's pictures or lists. `source` is its name in the Markdown page: `[^types]` there is source="types" here. */
const props = defineProps({
  source: { type: String, required: true },
});

const sources = inject('guide-sources', null);
const number = computed(() => (sources?.value.findIndex((s) => s.id === props.source) ?? -1) + 1);
</script>
