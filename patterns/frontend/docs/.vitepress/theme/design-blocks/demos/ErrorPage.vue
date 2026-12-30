<template>
  <DocDemo label="A whole page with an error. Its menu still works. We couldn’t send your permit. Our system is having trouble. Everything you typed is saved. Buttons: Try again, Send it later. Then: Still stuck? Talk to the permit office. Small, at the bottom: Reference 7F-204.">
    <PictureFrame size="large">
      <p class="bar"><strong>City permits</strong><span>Permits</span><span>Pay</span><span>Help</span></p>
      <div class="page">
        <p class="title">We couldn’t send your permit <DocPin n="1" /></p>
        <p class="text">Our system is having trouble. Everything you typed is saved. <DocPin n="2" /></p>
        <p class="actions"><UiButton size="sm" variant="primary">Try again</UiButton><UiButton size="sm">Send it later</UiButton><DocPin n="3" /></p>
        <p class="help">Still stuck? <PictureLink>Talk to the permit office</PictureLink> <DocPin n="4" /></p>
        <p class="code">Reference: 7F-204 <DocPin n="5" /></p>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
import PictureLink from './PictureLink.vue';
</script>

<style scoped>
.bar { display: flex; flex-wrap: wrap; gap: 4px 12px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); font-size: 13px; color: var(--tc-text-secondary); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.page { padding: 30px 28px; color: var(--tc-text-secondary); }
.title { font-size: 19px; font-weight: 600; color: var(--tc-text-strong); }
.page .text { margin: 6px 0 4px; }
.page .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 16px 0; }
.page .code { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--app-border); font-size: 13px; }
</style>
