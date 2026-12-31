<template>
  <DocDemo :label="words ? `An empty screen with a purple banner across the top that says ${words}.` : 'An empty screen with a purple banner across the top, and no words in it.'">
    <div class="screen"><p class="md-marking md-marking--cui">{{ words }}&nbsp;</p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** The top of a marked screen. Without `words`, it's color alone */
defineProps({ words: { type: String, default: '' } });
</script>

<style scoped>
.screen { width: 330px; max-width: 100%; height: 86px; box-sizing: border-box; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
</style>
