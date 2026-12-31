<template>
  <DocDemo :label="good ? 'A message: No permits match “dekc”. Did you mean deck? Button: Search for “deck”.' : 'A message: Whoops! Nothing to see here. There’s no button.'">
    <div class="none md-example"><EmptyMessage v-if="good" icon="search-x" title="No permits match “dekc”" text="Did you mean deck?" action="Search for “deck”" /><EmptyMessage v-else icon="ghost" title="Whoops!" text="Nothing to see here." /></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import EmptyMessage from './EmptyMessage.vue';

/** A search that found nothing: a `good` message with a next step, or a joke with none */
defineProps({ good: { type: Boolean, default: false } });
</script>

<style scoped>
.none { width: 270px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
</style>
