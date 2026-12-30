<template>
  <DocDemo :label="moved ? 'Three boxes shown as 3, 1, 2, though the HTML says 1, 2, 3.' : 'Three boxes shown as 1, 2, 3, the same order as the HTML.'">
    <div class="boxes"><span v-for="n in moved ? [3, 1, 2] : [1, 2, 3]" :key="n">{{ n }}</span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

defineProps({ moved: { type: Boolean, default: false } });
</script>

<style scoped>
.boxes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 210px; }
span { display: grid; place-items: center; height: 44px; border: 1.5px solid var(--tc-accent); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); font-weight: 600; color: var(--tc-accent-text); }
</style>
