<template>
  <DocDemo label="An upload box called Proof of address. It says: PDF, JPG or PNG, up to 10 MB each. A bill or a lease works. A button says Choose files, with or drop them here under it. Below are two files. lease.pdf, 2.1 MB, is uploaded and can be removed. water-bill.jpg is 60% of 4 MB, and can be canceled.">
    <PictureFrame size="medium">
      <div class="upload">
        <div><strong>Proof of address <DocPin n="1" /></strong><p class="quiet">PDF, JPG or PNG, up to 10 MB each. A bill or a lease works. <DocPin n="2" /></p></div>
        <div class="drop"><p><UiButton size="sm">Choose files</UiButton> <DocPin n="3" /></p><p class="quiet">or drop them here <DocPin n="4" /></p></div>
        <FileRow name="lease.pdf" note="2.1 MB. Uploaded" action="Remove" done><DocPin n="5" /></FileRow>
        <FileRow name="water-bill.jpg" note="60% of 4 MB" icon="image" action="Cancel" :percent="60" />
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FileRow from './FileRow.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.upload { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 20px; font-size: 13px; }
strong { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.quiet { color: var(--tc-text-secondary); }
.drop { display: grid; justify-items: center; gap: 8px; padding: 18px; border: 1.5px dashed var(--tc-border-control); border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); }
</style>
