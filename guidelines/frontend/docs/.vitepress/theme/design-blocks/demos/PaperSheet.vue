<template>
  <div class="paper"><slot /></div>
</template>

<script setup>
/** A sheet of paper: white with dark words, in both themes */
</script>

<style scoped>
.paper { box-sizing: border-box; width: 100%; min-width: 0; border: 1px solid var(--tc-border-strong); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-md); color: var(--tc-text-strong); color-scheme: light; text-align: left; }
</style>
