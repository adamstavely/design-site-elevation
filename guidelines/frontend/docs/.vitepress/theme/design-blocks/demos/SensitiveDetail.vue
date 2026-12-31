<template>
  <DocDemo label="A panel for Alex Example, case 20418. The whole Social Security number is showing, 987-65-4321, with a Hide button. Under it: We record who looks, and when. Hides again in 1 minute.">
    <PictureFrame size="small">
      <div class="panel">
        <strong class="title">Alex Example, case 20418 <DocPin n="1" /></strong>
        <div class="detail"><p><span>Social Security number</span><strong>987-65-4321</strong></p><UiButton size="sm">Hide</UiButton></div>
        <IconLine icon="history">We record who looks, and when<template #end><DocPin n="2" /></template></IconLine>
        <IconLine icon="timer">Hides again in 1 minute<template #end><DocPin n="3" /></template></IconLine>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import IconLine from './IconLine.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.panel { display: grid; gap: 12px; padding: 20px; font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 15px; }
.detail { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); }
.detail p { display: grid; color: var(--tc-text-secondary); }
.detail p strong { font-size: 16px; }
</style>
