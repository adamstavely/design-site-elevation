<template>
  <DocDemo label="Five empty boxes joined by a tangle of crossing lines.">
    <svg class="tangle md-example" viewBox="0 0 240 110" width="240" height="110"><path d="M30 20 120 55 200 30M30 20 200 30M30 90 120 55 200 90 30 90 30 20M200 30V90" /><rect v-for="[x, y] in boxes" :key="`${x}-${y}`" :x="x - 20" :y="y - 11" width="40" height="22" rx="5" /></svg>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

const boxes = [[30, 20], [30, 90], [120, 55], [200, 30], [200, 90]];
</script>

<style scoped>
.tangle { max-width: 100%; }
path { fill: none; stroke: var(--tc-border-control); }
rect { fill: var(--tc-surface-raised); stroke: var(--tc-border-control); }
</style>
