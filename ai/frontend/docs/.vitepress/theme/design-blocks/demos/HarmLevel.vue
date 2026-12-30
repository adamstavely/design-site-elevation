<template>
  <span class="level" role="img" :aria-label="`${words[level - 1]}: ${level} out of 4`"><i v-for="n in 4" :key="n" :class="{ on: n <= level }"></i></span>
</template>

<script setup>
/** How bad it is if something is wrong, from 1 to 4, small enough for a table cell */
defineProps({ level: { type: Number, required: true } });
const words = ['Little harm', 'Some harm', 'Real harm', 'Serious harm'];
</script>

<style scoped>
.level { display: inline-flex; gap: 4px; padding: 7px 0; }
i { width: 22px; height: 8px; border-radius: 3px; background: var(--tc-fill-strong); }
.on { background: var(--tc-accent); }
</style>
