<template>
  <p class="thinking"><span class="dots"><i></i><i></i><i></i></span><span>{{ text }}</span></p>
</template>

<script setup>
/** Three dots and a word: the AI is working */
defineProps({ text: { type: String, default: 'Thinking' } });
</script>

<style scoped>
.thinking { display: flex; align-items: center; gap: 9px; }
.dots { display: flex; gap: 4px; }
i { width: 7px; height: 7px; border-radius: var(--tc-radius-full); background: var(--tc-accent); }
i:nth-child(2) { opacity: 0.6; }
i:nth-child(3) { opacity: 0.35; }
</style>
