<template>
  <DocDemo label="A message box with the words Write a letter to Alex Example, SSN 987-65-4321, about. The number is underlined in red. A warning under it says: That looks like a Social Security number. You can write the letter without it. Buttons: Send anyway, Take it out.">
    <PictureFrame size="large">
      <div class="box">
        <p class="typed">Write a letter to Alex Example, SSN <mark>987-65-4321</mark>, about…</p>
        <AlertBox tone="warning" title="That looks like a Social Security number" text="You can write the letter without it."><template #title><DocPin n="1" /></template><template #text><DocPin n="2" /></template></AlertBox>
        <p class="actions"><UiButton size="sm">Send anyway</UiButton><UiButton size="sm" variant="primary">Take it out</UiButton><DocPin n="3" /></p>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AlertBox from './AlertBox.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.box { display: grid; gap: 12px; padding: 16px; font-size: 14px; }
.typed { min-height: 64px; box-sizing: border-box; padding: 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); }
mark { border-bottom: 2px solid var(--tc-status-danger-fg); background: var(--tc-status-danger-bg); color: var(--tc-text-strong); }
.actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
</style>
