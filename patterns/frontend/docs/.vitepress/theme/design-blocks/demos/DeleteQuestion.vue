<template>
  <DocDemo label="A box in front of the page: Delete 12 permits? They’ll be gone for everyone on your team. You can’t undo this. Buttons: Keep them, and a red one, Delete 12 permits.">
    <PictureFrame size="small">
      <div class="dialog">
        <strong>Delete 12 permits? <DocPin n="1" /></strong>
        <p class="text">They’ll be gone for everyone on your team. You can’t undo this. <DocPin n="2" /></p>
        <p class="actions"><DocPin n="3" /><UiButton size="sm">Keep them</UiButton><UiButton size="sm" variant="danger">Delete 12 permits</UiButton><DocPin n="4" /></p>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.dialog { padding: 20px; font-size: 14px; }
strong { font-size: 16px; font-weight: 600; color: var(--tc-text-strong); }
.text { margin: 8px 0 18px; color: var(--tc-text-secondary); }
.actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 10px; }
</style>
