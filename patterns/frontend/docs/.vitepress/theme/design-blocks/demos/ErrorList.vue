<template>
  <DocDemo :label="`A box at the top of a form, with a red border: ${title}. Links: ${errors.join(', ')}.`">
    <div class="list md-example"><strong>{{ title }}</strong><p v-for="error in errors" :key="error">{{ error }}</p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** The list of errors at the top of a form, with a link to each one */
defineProps({ title: { type: String, required: true }, errors: { type: Array, required: true } });
</script>

<style scoped>
.list { width: 240px; max-width: 100%; box-sizing: border-box; padding: 12px 14px; border: 2px solid var(--tc-status-danger-fg); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
p { color: var(--tc-status-danger-fg); text-decoration: underline; text-underline-offset: 2px; }
</style>
