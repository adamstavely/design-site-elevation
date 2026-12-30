<template>
  <DocDemo :label="moved ? 'A page called Deck permit. A new picture has appeared over the Continue button, and an arrow shows that the button moved down.' : 'A page called Deck permit. A gray box saves the picture’s place, with the Continue button under it.'">
    <div class="page md-example">
      <strong>Deck permit</strong>
      <p class="picture" :class="{ moved }">{{ moved ? 'New picture' : 'Picture goes here' }}</p>
      <p class="end"><UiButton size="sm" variant="primary">Continue</UiButton><span v-if="moved" class="quiet"><AppIcon name="arrow-down" />it moved</span></p>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** A small page with a picture on the way. `moved` pushes the button down when the picture arrives */
defineProps({ moved: { type: Boolean, default: false } });
</script>

<style scoped>
.page { display: grid; gap: 8px; width: 230px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.picture { display: grid; place-items: center; height: 48px; border: 1px solid transparent; border-radius: var(--app-radius-md); background: var(--tc-fill-default); color: var(--tc-text-secondary); }
.moved { border: 1px dashed var(--tc-status-danger-fg); }
.end, .quiet { display: flex; align-items: center; gap: 8px; color: var(--tc-text-secondary); }
.quiet .app-icon { font-size: 16px; color: var(--tc-status-danger-fg); }
</style>
