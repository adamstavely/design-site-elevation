<template>
  <p class="line"><span class="box" :class="{ on }"><AppIcon v-if="on" name="check" /></span><span class="words"><slot /></span><span v-if="count !== ''" class="count">{{ count }}</span></p>
</template>

<script setup>
/** A checkbox and its words, in a picture. `count` is how many things a filter would leave */
defineProps({ on: { type: Boolean, default: false }, count: { type: [String, Number], default: '' } });
</script>

<style scoped>
.line { display: flex; align-items: flex-start; gap: 9px; font-size: 13px; text-align: left; }
.box { display: grid; place-items: center; flex-shrink: 0; box-sizing: border-box; width: 16px; height: 16px; margin-top: 2px; border: 1px solid var(--tc-border-control); border-radius: 4px; background: var(--tc-surface-raised); }
.on { border-color: var(--tc-accent); background: var(--tc-accent); color: var(--tc-text-on-accent); }
.box .app-icon { font-size: 12px; }
.words { flex: 1; min-width: 0; }
.count { font-size: 12px; color: var(--tc-text-secondary); }
</style>
