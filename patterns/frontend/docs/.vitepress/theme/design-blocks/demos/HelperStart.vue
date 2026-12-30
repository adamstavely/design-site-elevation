<template>
  <DocDemo label="The first screen of a permit helper. I help you get city permits. I can find the right form and fill it in. I can’t approve anything. Two requests to try: Which permit do I need for a street party? And: Where has my café permit got to? Then a box to type in, and a note: I can see your permits, and nothing else. I get things wrong sometimes, so check dates and fees.">
    <PictureFrame class="start">
      <div><p class="job">I help you get city permits <DocPin n="1" /></p><p class="limits">I can find the right form and fill it in. I can’t approve anything. <DocPin n="2" /></p></div>
      <div class="try"><p class="quiet">Try one <DocPin n="3" /></p><p v-for="request in requests" :key="request" class="request"><span>{{ request }}</span><AppIcon name="arrow-right" /></p></div>
      <ChatField />
      <p class="quiet">I can see your permits, and nothing else. I get things wrong sometimes, so check dates and fees. <DocPin n="4" /></p>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import ChatField from './ChatField.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';

const requests = ['Which permit do I need for a street party?', 'Where has my café permit got to?'];
</script>

<style scoped>
.start { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 22px; }
.job { font-size: 18px; font-weight: 600; color: var(--tc-text-strong); }
.limits { color: var(--tc-text-secondary); }
.try { display: grid; gap: 8px; }
.quiet { font-size: 13px; color: var(--tc-text-secondary); }
.request { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); font-size: 13px; }
.app-icon { flex-shrink: 0; font-size: 14px; }
</style>
