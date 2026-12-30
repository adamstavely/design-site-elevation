<template>
  <DocDemo label="A screen called Inspections, with nothing in it yet. A message in the middle: No inspections booked. When you book a visit, the date and time show up here. Button: Book an inspection.">
    <PictureFrame class="screen">
      <p class="bar">Inspections</p>
      <EmptyMessage class="middle" icon="calendar" title="No inspections booked" text="When you book a visit, the date and time show up here." action="Book an inspection"><template #title><DocPin n="1" /></template><template #text><DocPin n="2" /></template><template #action><DocPin n="3" /></template></EmptyMessage>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import EmptyMessage from './EmptyMessage.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.screen { max-width: 460px; }
.bar { padding: 10px 14px; border-bottom: 1px solid var(--app-border); font-size: 13px; font-weight: 600; color: var(--tc-text-strong); }
.middle { padding: 34px 20px; }
</style>
