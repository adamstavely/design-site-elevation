<template>
  <DocDemo :label="`A form field, ${label}, with “${value}” in it. An error above the box says: ${error}.`">
    <div class="field md-example"><FieldBox :label="label" :value="value" :error="error" /></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import FieldBox from './FieldBox.vue';

/** One form field with a mistake in it */
defineProps({ label: { type: String, required: true }, value: { type: String, default: '' }, error: { type: String, required: true } });
</script>

<style scoped>
.field { width: 210px; max-width: 100%; }
</style>
