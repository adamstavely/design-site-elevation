<template>
  <AppPicture title="Finding 1 of 5" icon="file-search" label="A finding. Title: People can’t find where to change their address. Severity: high. 6 of 8 people looked under Contact us first. Four gave up and said they’d call. A quote from P3: I’d expect it to be with the phone number, not with my password. Try: add Change your address to Contact us. Owner: Accounts team.">
    <p class="title"><strong>People can’t find where to change their address <DocPin n="1" /></strong><span class="level"><span class="md-badge md-badge--warning">High</span> <DocPin n="2" /></span></p>
    <p><strong>6 of 8 people</strong> looked under “Contact us” first. Four gave up and said they’d call. <DocPin n="3" /></p>
    <p class="quote">“I’d expect it to be with the phone number, not with my password.” <span class="who">P3</span> <DocPin n="4" /></p>
    <ScreenCard tone="accent" class="fix"><IconLine icon="arrow-right" tone="strong"><strong>Try:</strong> add “Change your address” to Contact us <DocPin n="5" /></IconLine><span class="who">Owner: Accounts team</span></ScreenCard>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import IconLine from './IconLine.vue';
import ScreenCard from './ScreenCard.vue';
</script>

<style scoped>
.title { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 12px; font-size: 16px; }
.level { white-space: nowrap; }
.quote { padding-left: 14px; border-left: 3px solid var(--app-accent-border); }
.who { font-size: 13px; color: var(--tc-text-secondary); }
.fix { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; }
</style>
