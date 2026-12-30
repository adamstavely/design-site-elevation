<template>
  <div class="pointer" :class="{ pointing: !step }">
    <p class="title"><span>{{ title }} <slot name="title" /></span><AppIcon v-if="!step" name="x" /></p>
    <p class="text">{{ text }} <slot name="text" /></p>
    <p class="actions"><span class="main">{{ action }}</span><span v-if="!step" class="later">Not now</span><slot name="actions" /></p>
  </div>
</template>

<script setup>
/** A small box that points up at something new. `step` is for one that belongs to a tour. The slots hold pins */
defineProps({ title: { type: String, required: true }, text: { type: String, required: true }, action: { type: String, default: 'Try it' }, step: { type: Boolean, default: false } });
</script>

<style scoped>
.pointer { position: relative; box-sizing: border-box; width: 240px; max-width: 100%; padding: 14px 16px; border-radius: 10px; background: var(--app-action); font-size: 13px; text-align: left; color: var(--app-text-on-action); }
.pointing::before { content: ''; position: absolute; top: -6px; left: 26px; width: 12px; height: 12px; background: inherit; transform: rotate(45deg); }
.title { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; font-weight: 600; }
.app-icon { flex-shrink: 0; margin-top: 2px; font-size: 15px; }
.pointer .text { margin: 3px 0 10px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.main { padding: 4px 11px; border-radius: var(--app-radius-md); background: var(--app-text-on-action); font-weight: 600; color: var(--app-action); }
.later { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.pointer :deep(.md-pin) { background: var(--app-text-on-action); color: var(--app-action); }
</style>
