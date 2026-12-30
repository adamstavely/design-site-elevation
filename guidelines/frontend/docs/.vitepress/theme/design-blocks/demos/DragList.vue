<template>
  <DocDemo label="A list of three sections. Photos can be moved with its drag handle or its up and down buttons, and a message says it moved to 2 of 3.">
    <div class="list">
      <div v-for="name in ['Summary', 'Photos', 'Follow-ups']" :key="name" class="item" :class="{ on: name === 'Photos' }">
        <AppIcon name="grip-vertical" /><DocPin v-if="name === 'Photos'" n="1" />
        <span class="name">{{ name }}</span>
        <DocPin v-if="name === 'Photos'" n="2" />
        <UiButton icon="arrow-up" icon-only size="sm" :label="`Move ${name} up`" /><UiButton icon="arrow-down" icon-only size="sm" :label="`Move ${name} down`" />
      </div>
      <p class="said"><AppIcon name="speech" />“Photos moved to 2 of 3”<DocPin n="3" /></p>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.list { display: grid; gap: 10px; max-width: 420px; margin: 0 auto; }
.item { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.item > .app-icon { font-size: 16px; color: var(--tc-text-muted); }
.said .app-icon { font-size: 16px; }
.on { outline: 2px solid var(--tc-focus-ring); outline-offset: 2px; }
.name { flex: 1; }
.said { display: flex; align-items: center; gap: 8px; margin-top: 4px; padding: 8px 12px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
</style>
