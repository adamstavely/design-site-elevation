<template>
  <DocDemo :label="described">
    <div class="kind md-example"><SearchField v-if="search" :text="search" /><EmptyMessage v-bind="message" /></div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import DocDemo from './DocDemo.vue';
import EmptyMessage from './EmptyMessage.vue';
import SearchField from './SearchField.vue';

/** A reason something is empty: yet (nothing yet), found (nothing found), done or locked */
const props = defineProps({ kind: { type: String, required: true } });
const kinds = {
  yet: { icon: 'file-text', title: 'No permits yet', text: 'Permits you apply for show up here.', action: 'Apply for a permit' },
  found: { title: 'Nothing matches “harbr”', text: 'Check the spelling, or see them all.', action: 'Clear search', quiet: true },
  done: { icon: 'circle-check', title: 'You’re all caught up', text: 'New permits to review show up here.' },
  locked: { icon: 'lock', title: 'You can’t see these permits yet', text: 'The Harbor team can let you in.', action: 'Ask for access', quiet: true },
};
const message = computed(() => kinds[props.kind]);
const search = computed(() => (props.kind === 'found' ? 'harbr' : ''));
const described = computed(() => `${search.value ? `A search for ${search.value}, and under it a` : 'A'} message: ${message.value.title}. ${message.value.text}${message.value.action ? ` Button: ${message.value.action}.` : ''}`);
</script>

<style scoped>
.kind { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; width: 240px; max-width: 100%; }
</style>
