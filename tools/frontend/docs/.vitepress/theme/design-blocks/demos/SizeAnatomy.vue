<template>
  <DocDemo label="A line of code, gap: 1.5rem. 1.5 is the number and rem is the unit." plain>
    <div class="size"><span class="name">gap:</span><span class="part"><span class="value">1.5</span><DocPin n="1" /></span><span class="part"><span class="value">rem</span><DocPin n="2" /></span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.size { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; font: 500 34px/50px var(--tc-font-mono); color: var(--tc-text-strong); }
.name { color: var(--tc-text-secondary); }
.part { display: grid; justify-items: center; gap: 8px; }
.value { padding: 0 12px; border: 2px solid var(--app-accent-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
@media (max-width: 400px) { .size { font-size: 26px; } }
</style>
