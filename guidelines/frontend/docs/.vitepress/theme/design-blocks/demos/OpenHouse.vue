<template>
  <DocDemo label="A banner: Open house, May 4, 10 AM to 2 PM.">
    <div class="banner"><strong>Open house</strong><span>May 4, 10 AM to 2 PM</span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.banner { display: grid; gap: 2px; padding: 20px; border-radius: var(--app-radius-lg); background: linear-gradient(135deg, var(--tc-accent-subtle), var(--tc-accent-highlight)); text-align: center; font-size: 13px; color: var(--tc-text-strong); }
strong { font-size: 20px; line-height: 28px; font-weight: 600; }
</style>
