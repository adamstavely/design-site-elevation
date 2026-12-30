<template>
  <DocDemo :label="slides ? 'A large panel sliding across the screen.' : 'A panel that appears in place.'">
    <div class="screen"><span class="panel" :class="{ slides }">{{ slides ? '' : 'Appears' }}</span><AppIcon v-if="slides" name="arrow-left" /></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

defineProps({ slides: { type: Boolean, default: false } });
</script>

<style scoped>
.screen { position: relative; width: 200px; height: 96px; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.panel { position: absolute; inset: 0 0 0 90px; display: grid; place-items: center; border-left: 1px solid var(--app-accent-border); background: var(--tc-accent-subtle); font-size: 12px; font-weight: 500; }
.slides { inset: 0 -30px 0 120px; }
.app-icon { position: absolute; left: 44px; top: 36px; font-size: 22px; color: var(--tc-text-secondary); }
</style>
