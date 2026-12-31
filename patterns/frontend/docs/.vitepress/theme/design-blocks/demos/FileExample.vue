<template>
  <DocDemo :label="described"><div class="one md-example"><FileRow v-bind="$props" /></div></DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import DocDemo from './DocDemo.vue';
import FileRow from './FileRow.vue';

/** One file at one moment of an upload. The props are the same as FileRow's */
const props = defineProps({ name: { type: String, required: true }, note: { type: String, required: true }, action: { type: String, default: '' }, percent: { type: Number, default: 0 }, done: { type: Boolean, default: false }, wrong: { type: Boolean, default: false } });
const described = computed(() => `A file, ${props.name}. ${props.wrong ? 'An error says: ' : ''}${props.note}.${props.done ? ' It has a green check.' : ''}${props.action ? ` Button: ${props.action}.` : ''}`);
</script>

<style scoped>
.one { width: 220px; max-width: 100%; }
</style>
