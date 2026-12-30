<template>
  <span class="ai-pill"><slot /></span>
</template>

<script setup>
/** The label that marks AI's work, drawn in a picture */
</script>

<style scoped>
.ai-pill {
  @apply inline-flex items-center gap-1 h-5.5 px-2.5 rounded-pill text-xs font-medium whitespace-nowrap;
  background: light-dark(var(--tc-violet-50), var(--tc-violet-950));
  color: light-dark(var(--tc-violet-600), var(--tc-violet-300));
}
</style>
