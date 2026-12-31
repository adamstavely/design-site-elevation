<template>
  <DocDemo label="An upload box called Proof of address, with an error at the top: 1 of 3 files didn’t upload. The other two are safe. Below are three files. lease.pdf and water-bill.pdf are uploaded, and can be removed. house.heic has a red border and says: Use a PDF, JPG or PNG. Its link says Pick another.">
    <PictureFrame size="medium">
      <div class="upload">
        <strong>Proof of address</strong>
        <AlertBox tone="danger" title="1 of 3 files didn’t upload" text="The other two are safe."><template #title><DocPin n="1" /></template><template #text><DocPin n="2" /></template></AlertBox>
        <FileRow name="lease.pdf" note="2.1 MB. Uploaded" action="Remove" done />
        <FileRow name="water-bill.pdf" note="0.4 MB. Uploaded" action="Remove" done />
        <FileRow name="house.heic" note="Use a PDF, JPG or PNG" action="Pick another" wrong><template #note><DocPin n="3" /></template><DocPin n="4" /></FileRow>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import AlertBox from './AlertBox.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FileRow from './FileRow.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.upload { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 20px; }
strong { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
</style>
