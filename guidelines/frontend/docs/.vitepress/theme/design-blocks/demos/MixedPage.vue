<template>
  <DocDemo label="Three things on one page: Office hours, no marking. Alex Example’s address, CUI. Map of the building, no marking. An arrow leads to the words So the whole page says, and a purple CUI banner.">
    <div class="page">
      <p v-for="[name, marked] in things" :key="name" class="thing"><span>{{ name }}</span><span class="md-badge" :class="marked ? 'md-badge--accent' : 'md-badge--neutral'">{{ marked ? 'CUI' : 'No marking' }}</span></p>
      <p class="so"><AppIcon name="arrow-down" />So the whole page says</p>
      <p class="md-marking md-marking--cui whole">CUI</p>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

const things = [['Office hours'], ['Alex Example’s address', true], ['Map of the building']];
</script>

<style scoped>
.page { display: grid; gap: 10px; max-width: 520px; margin: 0 auto; font-size: 13px; text-align: left; }
.thing { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.so { display: flex; align-items: center; justify-content: center; gap: 8px; color: var(--tc-text-secondary); }
.so .app-icon { font-size: 16px; }
.whole { border-radius: var(--app-radius-lg); }
</style>
