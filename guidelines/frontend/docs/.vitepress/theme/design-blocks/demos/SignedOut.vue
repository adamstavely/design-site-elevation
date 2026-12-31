<template>
  <DocDemo label="A message: You’ve been signed out. Please start again.">
    <div class="card md-example"><EmptyMessage icon="log-out" title="You’ve been signed out" text="Please start again." /></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import EmptyMessage from './EmptyMessage.vue';
</script>

<style scoped>
.card { width: 270px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
</style>
