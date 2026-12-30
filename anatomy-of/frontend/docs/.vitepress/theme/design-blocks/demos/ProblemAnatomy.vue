<template>
  <AppPicture title="The problem" icon="crosshair" label="A problem statement: People renewing a benefit online leave at the income step because it asks for figures they don’t have. 12 of 15 people we watched.">
    <p class="line">People renewing a benefit online <DocPin n="1" /></p>
    <p class="line">leave at the income step because it asks for figures they don’t have. <DocPin n="2" /></p>
    <p class="proof">12 of 15 people we watched <DocPin n="3" /></p>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.line { font-size: 16px; font-weight: 600; color: var(--tc-text-strong); }
.proof { padding-top: 14px; border-top: 1px solid var(--app-border); color: var(--tc-text-secondary); }
</style>
