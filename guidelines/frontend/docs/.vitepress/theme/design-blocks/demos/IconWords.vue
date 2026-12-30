<template>
  <DocDemo :label="alone ? 'Three buttons with only an icon. Nothing says what they do.' : 'Two buttons, each with an icon and a word: Archive and Share.'">
    <div class="row">
      <template v-if="alone"><UiButton v-for="i in ['archive', 'diff', 'waypoints']" :key="i" :icon="i" icon-only label="Unknown" /></template>
      <template v-else><UiButton icon="archive">Archive</UiButton><UiButton icon="share-2">Share</UiButton></template>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

defineProps({ alone: { type: Boolean, default: false } });
</script>

<style scoped>
.row { display: flex; gap: 10px; }
</style>
