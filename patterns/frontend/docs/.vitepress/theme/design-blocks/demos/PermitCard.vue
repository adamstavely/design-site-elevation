<template>
  <div class="card"><div class="art"><AppIcon :name="icon" /></div><div class="words"><strong>{{ name }}</strong><span class="md-badge" :class="`md-badge--${tone}`">{{ status }}</span></div></div>
</template>

<script setup>
/** A small card for one permit, with a picture area and its status */
defineProps({ name: { type: String, required: true }, icon: { type: String, required: true }, status: { type: String, required: true }, tone: { type: String, required: true } });
</script>

<style scoped>
.card { overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.art { display: grid; place-items: center; height: 54px; background: var(--tc-accent-highlight); font-size: 22px; color: var(--tc-accent-text); }
.art .app-icon { font-size: 22px; }
.words { display: grid; justify-items: start; gap: 5px; padding: 10px 12px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
</style>
