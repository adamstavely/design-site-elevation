<template>
  <AppPicture title="Policy finder" label="The first screen of a policy finder, labeled AI assistant. Its heading says: Find a policy, and see where it says so. It’s good for finding the right page and explaining it simply. It’s not for legal advice or decisions about a case. Two example questions follow, then a line saying it reads 214 policy pages, updated June 2.">
    <template #top><span class="md-badge md-badge--neutral">AI assistant</span></template>
    <p class="job">Find a policy, and see where it says so <DocPin n="1" /></p>
    <div class="cols">
      <ScreenCard><p><strong>Good for</strong> <DocPin n="2" /></p><IconLine icon="check">Finding the right page</IconLine><IconLine icon="check">Explaining it simply</IconLine></ScreenCard>
      <ScreenCard><p><strong>Not for</strong> <DocPin n="3" /></p><IconLine icon="x">Legal advice</IconLine><IconLine icon="x">Decisions about a case</IconLine></ScreenCard>
    </div>
    <p class="examples"><span class="md-badge md-badge--accent">Can I work from another state?</span><span class="md-badge md-badge--accent">Who approves travel?</span><DocPin n="4" /></p>
    <p class="knows">Reads 214 policy pages. Updated June 2. <DocPin n="5" /></p>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import IconLine from './IconLine.vue';
import ScreenCard from './ScreenCard.vue';
</script>

<style scoped>
.job { font-size: 18px; font-weight: 600; color: var(--tc-text-strong); }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 14px; }
.cols .line { margin-top: 5px; }
.examples { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.knows { font-size: 13px; color: var(--tc-text-secondary); }
</style>
