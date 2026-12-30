<template>
  <AppPicture title="Can you spare 45 minutes?" icon="mail" label="An email. Subject: Can you spare 45 minutes? We’re making permits easier, and we’d like to learn from you. Show us how you’d apply, by phone or video, any time next week. It’s up to you. It won’t affect any application you have. Need an interpreter, captions or anything else? Tell us. A Pick a time button. From Riley Chen, Permits team, with a phone number.">
    <template #top><DocPin n="1" /></template>
    <p>We’re making permits easier, and we’d like to learn from you. <DocPin n="2" /></p>
    <p>Show us how you’d apply, by phone or video, any time next week. <DocPin n="3" /></p>
    <p>It’s up to you. It won’t affect any application you have. <DocPin n="4" /></p>
    <p>Need an interpreter, captions or anything else? Tell us. <DocPin n="5" /></p>
    <p><UiButton size="sm" variant="primary">Pick a time</UiButton></p>
    <p class="from"><strong>Riley Chen</strong>, Permits team, 555-0142 <DocPin n="6" /></p>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.from { padding-top: 14px; border-top: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.from strong { font-weight: 600; color: var(--tc-text-strong); }
</style>
