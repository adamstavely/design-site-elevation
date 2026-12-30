<template>
  <DocDemo label="An error: We couldn’t send your permit. The connection dropped. Everything you typed is saved. Buttons: Try again, Send it later.">
    <div class="error"><AlertBox tone="danger" title="We couldn’t send your permit" text="The connection dropped. Everything you typed is saved."><template #title><DocPin n="1" /></template><template #text><DocPin n="2" /></template></AlertBox>
      <p><UiButton size="sm" variant="primary">Try again</UiButton><UiButton size="sm">Send it later</UiButton><DocPin n="3" /></p></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AlertBox from './AlertBox.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.error { max-width: 470px; margin: 0 auto; }
.error > p { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 12px; }
</style>
