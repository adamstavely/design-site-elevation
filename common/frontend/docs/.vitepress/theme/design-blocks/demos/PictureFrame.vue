<template>
  <div class="frame" :class="size"><slot /></div>
</template>

<script setup>
/** The edge of an app's screen or window. `size` is how wide it is: small, medium or large */
defineProps({ size: { type: String, default: 'medium' } });
</script>

<style scoped>
.frame { overflow: hidden; box-sizing: border-box; max-width: 520px; margin: 0 auto; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); text-align: left; }
.small { max-width: 430px; }
.large { max-width: 560px; }
</style>
